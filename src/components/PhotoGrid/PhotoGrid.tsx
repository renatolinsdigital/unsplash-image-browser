import React, { useCallback, useEffect, useRef, useState } from 'react';
import GridItem, { GridColumn, GridItemTitle, GridItemPhoto, GridItemHoverContent } from './PhotoGrid.styled';
import PhotoDetails from './PhotoDetails';
import { PhotoGripProps } from './PhotoGrid.model';
import { UnsplashPhoto } from './UnsplashPhoto.model';
import BoxStyled from '../BoxStyled/BoxStyled';
import Spinner from '../Spinner/Spinner';
import { limitTextLength, splitPhotos, addOrderingFlag } from './Photogrid.functions';
import {
  COLUMNS,
  MAX_GRID_WIDTH,
  MAX_TITLE_SIZE,
  DEFAULT_PADDING,
  PHOTOS_PER_PAGE,
  IS_TITLE_VISIBLE
} from './PhotoGrid.config';

function PhotoGrid({ photos: incomingPhotos, isLoading, onLoadMore }: PhotoGripProps) {
  const [photoColumns, setPhotoColumns] = useState<UnsplashPhoto[][]>([]);
  const scrollableElementRef = useRef(null);
  const observer = useRef<IntersectionObserver | null>(null);

  const lastPhotoOfShortestColumn = useCallback((element: HTMLDivElement | null) => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      const observedPhotoElement = entries[0];
      if (observedPhotoElement?.isIntersecting && onLoadMore) {
        onLoadMore();
      }
    });
    if (element) observer.current.observe(element);
  }, [isLoading, onLoadMore]);

  useEffect(() => {
    if (!incomingPhotos.length) {
      setPhotoColumns([]);
      return;
    }
    const chunkSizePerPage = Math.ceil(PHOTOS_PER_PAGE / COLUMNS);
    const lastPage = incomingPhotos.slice(-PHOTOS_PER_PAGE);
    const lastPageSplit = splitPhotos(lastPage, chunkSizePerPage);
    if (incomingPhotos.length <= PHOTOS_PER_PAGE) {
      const updatedColumns = addOrderingFlag(lastPageSplit);
      setPhotoColumns(updatedColumns);
      return;
    }
    setPhotoColumns(photoColumns => addOrderingFlag(
      photoColumns.map(
        (column, columnIndex) => [...column, ...(lastPageSplit[columnIndex] ?? [])]
      )
    ));
  }, [incomingPhotos]);

  return (
    <>
      <BoxStyled
        overflowY="scroll"
        alignItems="flex-start"
        justifyContent="center"
        ref={scrollableElementRef}
        maxWidth={MAX_GRID_WIDTH}
        isFlexWrapping
        paddingBottom={isLoading ? 15 : 100}
      >
        {
          isLoading
          && !photoColumns.length
          && (
            <Spinner
              width={60}
              height={60}
              paddingTop={30}
              rotationSpeed={100}
            />
          )
        }
        {
          photoColumns.map((photoColumn, columnIndex) => {
            return (
              <GridColumn
                key={`column-${columnIndex}`}
                $columns={COLUMNS}
              >
                {
                  photoColumn.map((photo: UnsplashPhoto, photoIndex) => {
                    if (!photo) return null;
                    const { id, user, description, alt_description: altDescription } = photo;
                    const { first_name: firstName, last_name: lastName, username } = user;

                    const photoDetails = { username, lastName, firstName };
                    const totalPagesChunkSize = Math.ceil(incomingPhotos.length / COLUMNS);
                    const isLastPhotoOfTheColumn = photoIndex + 1 === totalPagesChunkSize;

                    const title = description
                      ? limitTextLength(description, MAX_TITLE_SIZE)
                      : altDescription
                        ? limitTextLength(altDescription, MAX_TITLE_SIZE)
                        : '-';
                    return (
                      <React.Fragment key={`photo-${id}`}>
                        <GridItem
                          maxWidth="100%"
                          onClick={() => { }}
                          ref={photo.isLastPhotoOfShortestPhotoSequence ? lastPhotoOfShortestColumn : null}
                          paddingTop={DEFAULT_PADDING}
                          paddingLeft={DEFAULT_PADDING}
                          paddingRight={DEFAULT_PADDING}
                          paddingBottom={DEFAULT_PADDING}
                        >
                          {
                            IS_TITLE_VISIBLE
                            && (
                              <GridItemTitle>
                                {title}
                              </GridItemTitle>
                            )
                          }
                          <GridItemPhoto
                            src={photo.urls.thumb}
                            alt={photo.alt_description}
                          />
                          <GridItemHoverContent id="hover-content">
                            <PhotoDetails {...photoDetails} />
                          </GridItemHoverContent>
                        </GridItem>
                        {
                          isLoading
                          && isLastPhotoOfTheColumn
                          && (
                            <Spinner
                              width={100}
                              height={100}
                              paddingTop={25}
                              rotationSpeed={80}
                            />
                          )
                        }
                      </React.Fragment>
                    )
                  })
                }
              </GridColumn>
            )
          })
        }
      </BoxStyled>
    </>
  )
}

export default PhotoGrid;