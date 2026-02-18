import { ReactNode } from 'react';
import { BoxProps } from '../../models';
import { ReactInputEvent } from '../../models';

export type TextInputProps = BoxProps & {
  id?: string;
  name?: string;
  flex?: number;
  value: string;
  maxLength?: number;
  textColor?: string;
  isReadOnly?: boolean;
  leftIcon?: ReactNode;
  placeHolder?: string;
  isDisabled?: boolean;
  rightIcon?: ReactNode;
  placeHolderColor?: string;
  fontSize?: string | number;
  fontWeight?: string | number;

  onENTERKeyPress?(): void;
  onKeyUp?(event?: ReactInputEvent): void;
  onChange?(event?: ReactInputEvent): void;
  onKeyDown?(event?: ReactInputEvent): void;
  onKeyPress?(event?: ReactInputEvent): void;
}

export interface CommonStyledProps {
  flex?: number | string;
  maxWidth?: number | string;
  minWidth?: number | string;
  maxHeight?: number | string;
  minHeight?: number | string;
}

export type TextInputContainerStyledProps = CommonStyledProps & {
  marginTop?: string | number;
  marginLeft?: string | number;
  marginRight?: string | number;
  marginBottom?: string | number;
}

export type TextInputStyledProps = CommonStyledProps & {
  textColor?: string;
  placeHolderColor?: string;
  fontSize: string | number;
  fontWeight: string | number;
  isLeftIconRendered?: boolean;
  isRightIconRendered?: boolean;

  paddingTop?: string | number;
  paddingLeft?: string | number;
  paddingRight?: string | number;
  paddingBottom?: string | number;
}


