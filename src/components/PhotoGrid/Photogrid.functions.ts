import { UnsplashPhoto } from "./UnsplashPhoto.model";


export const splitPhotos = (photos: UnsplashPhoto[], chunkSize: number) => {
  const splittedArray = [];
  for (let i = 0; i < photos.length; i += chunkSize) {
    const chunk = photos.slice(i, i + chunkSize);
    splittedArray.push(chunk)
  }
  return splittedArray;
}

/* Adds a flag for the last photo of shortest photo sequence(column) */
export const addOrderingFlag = (splittedColumns: UnsplashPhoto[][]) => {

  const columnHeights = splittedColumns.map(column =>
    column.map(photo => photo.height)
      .reduce((accumulator, next) => accumulator + next)
  );

  // Considering lowest height according to Unsplash photo's object heights,
  // not UI rendered images
  const lowestHeight = Math.min(...columnHeights);
  const indexOfTheShortestColumn = columnHeights.indexOf(lowestHeight);

  const parsedColumns = splittedColumns.map((column, columnIndex) => {
    if (columnIndex !== indexOfTheShortestColumn) {
      return column.map(photo => ({ ...photo, ...{ isLastPhotoOfShortestPhotoSequence: false } }));
    }

    return column.map((photo, photoIndex, columnPhotos) => (
      { ...photo, ...{ isLastPhotoOfShortestPhotoSequence: (photoIndex === columnPhotos.length - 1) } }
    ))
  })

  return parsedColumns;

}

export const limitTextLength = (text: string, limit: number) => {
  return text.length > limit
    ? `${text.substring(0, limit)}...`
    : text;
}

export const onClickSuppress = (event: React.MouseEvent<HTMLButtonElement>) => {
  event.preventDefault();
  event.stopPropagation();
}
