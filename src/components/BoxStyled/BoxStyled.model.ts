import type { AlignItems, BoxPositions, BoxProps, JustifyContent } from '../../models';

type BoxStyledProps = BoxProps & {
  id?: string;
  border?: string;
  isRemoved?: boolean;
  isVertical?: boolean;
  isStretched?: boolean;
  top?: string | number;
  left?: string | number;
  right?: string | number;
  bottom?: string | number;

  flex?: number | string;
  position?: BoxPositions;
  alignItems?: AlignItems;
  isFlexWrapping?: boolean;
  minWidth?: string | number;
  maxWidth?: string | number;
  minHeight?: string | number;
  maxHeight?: string | number;
  verticalBreakPoint?: number;
  borderRadius?: string | number;
  justifyContent?: JustifyContent;
};

export default BoxStyledProps;
