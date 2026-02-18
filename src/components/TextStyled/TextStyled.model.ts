import { TextElementProps } from "../../models";

type TextProps = TextElementProps & {
  as?:
  'p'
  | 'b'
  | 'em'
  | 'del'
  | 'sub'
  | 'sup'
  | 'ins'
  | 'mark'
  | 'span'
  | 'small'
  | 'strong';
  cursor?: string;
  hoverBackgroundColor?: string;
};

export default TextProps;
