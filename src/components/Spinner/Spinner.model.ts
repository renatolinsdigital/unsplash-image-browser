import type { IconProps } from '../../models';

type SpinnerProps =
  Omit<IconProps, 'rotationDegrees'> & {
    rotationSpeed: number;
  }

export default SpinnerProps;
