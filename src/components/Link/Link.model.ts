import { ReactNode } from 'react';

interface LinkProps {
  color?: string;
  label?: string;
  location?: string;
  hoverColor?: string;
  children?: ReactNode;
  fontSize?: string | number;
  isOpeningInNewTab?: boolean;

  paddingTop?: number | string;
  paddingLeft?: number | string;
  paddingRight?: number | string;
  paddingBottom?: number | string;
}

export default LinkProps;
