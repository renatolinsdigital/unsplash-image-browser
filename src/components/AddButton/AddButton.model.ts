export type AddButtonSize = 'small' | 'medium' | 'large';

export interface AddButtonProps {
  onClick?(): void;
  size?: AddButtonSize;
}


