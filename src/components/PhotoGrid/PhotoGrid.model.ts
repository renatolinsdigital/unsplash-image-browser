import type { BoxProps } from '../../models';
import { UnsplashPhoto } from './UnsplashPhoto.model';

export interface TitleProps {
  color?: string;
  $isSmall?: boolean;
  fontFamily?: string;
}

export interface PhotoProps {
  alt: string;
}

export interface PhotoGripProps {
  isLoading?: boolean;
  photos: UnsplashPhoto[];
  onLoadMore?(): void;
}

export interface HoverContentProps {
  $isContentCentered?: boolean;
}

export type GridItemProps = BoxProps & {
  onClick?(): void;
}
