import BoxProps from "./BoxProps.model";

type TextElementProps = BoxProps & {
  color?: string;
  isBold?: boolean;
  alignItems?: string;
  fontFamily?: string;
  isFlexible?: boolean;
  isStretched?: boolean;
  flex?: number | string;
  justifyContent?: string;
  isInUpperCase?: boolean;
  fontSize?: string | number;
  lineHeight?: string | number;
  fontWeight?: string | number;

  wordWrap?:
  'normal'
  | 'break-word'
  | 'initial'
  | 'inherit';

  textAlign?:
  'left'
  | 'end'
  | 'start'
  | 'right'
  | 'unset'
  | 'center'
  | 'justify'
  | 'inherit'
  | 'initial'
  | 'match-parent'
};

export default TextElementProps;
