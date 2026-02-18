import styled, { CSSObject } from 'styled-components';
import { DEFAULT_PADDING, IMAGE_BORDER_RADIUS } from './PhotoGrid.config';
import { GridItemProps, PhotoProps, TitleProps, HoverContentProps } from './PhotoGrid.model';

const GridItem = styled.div<GridItemProps>(
  ({
    onClick,

    marginTop = 0,
    marginLeft = 0,
    marginRight = 0,
    marginBottom = 0,

    paddingTop = 0,
    paddingLeft = 0,
    paddingRight = 0,
    paddingBottom = 0,

    maxWidth = 'auto',
    minWidth = 'auto',
    maxHeight = 'auto',
    minHeight = 'auto',
  }): CSSObject => {
    return {
      maxWidth,
      minWidth,
      maxHeight,
      minHeight,

      paddingTop,
      paddingLeft,
      paddingRight,
      paddingBottom,

      marginTop,
      marginLeft,
      marginRight,
      marginBottom,

      display: 'flex',
      overflow: 'hidden',
      width: '100%',
      position: 'relative',
      alignItems: 'center',
      flexDirection: 'column',
      borderRadius: IMAGE_BORDER_RADIUS,
      margin: DEFAULT_PADDING,
      cursor: onClick ? 'pointer' : 'default',
      'img': {
        boxShadow: '0px 0px 5px 0px rgba(0, 0, 0, .4)',
      },

      '&:hover #hover-content': {
        top: DEFAULT_PADDING,
      },
    };
  },
);

export const GridItemTitle = styled.span<TitleProps>(
  ({ color, $isSmall = true, fontFamily }): CSSObject => ({
    color,
    flex: 1,
    fontFamily,
    padding: 4,
    maxWidth: '100%',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    justifyContent: 'center',
    fontSize: $isSmall ? 12.25 : 14,
  }),
);

export const GridItemPhoto = styled.img<PhotoProps>(
  (): CSSObject => ({
    width: '100%',
    height: 'auto',
    display: 'block',
    borderRadius: IMAGE_BORDER_RADIUS,
  }),
);

export const GridItemHoverContent = styled.div<HoverContentProps>(
  ({ $isContentCentered = false }): CSSObject => ({
    flex: 1,
    top: '101%',
    display: 'flex',
    position: 'absolute',
    alignItems: 'center',
    left: DEFAULT_PADDING,
    flexDirection: 'column',
    transition: 'all .01s ease',
    borderRadius: IMAGE_BORDER_RADIUS,
    width: `calc(100% - ${DEFAULT_PADDING * 2}px)`,
    height: `calc(100% - ${DEFAULT_PADDING * 2}px)`,
    justifyContent: $isContentCentered ? 'center' : 'flex-end',
    backgroundImage: 'linear-gradient(transparent, rgba(0, 0, 0, 0.5))',
  }),
);

export const GridColumn = styled.div<{ $columns: number }>(({ $columns }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  justifyContent: 'flex-start',
  maxWidth: `${100 / $columns}%`,
  minWidth: 140,
}));

export default GridItem;

