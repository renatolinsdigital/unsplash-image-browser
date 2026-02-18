import styled, { CSSObject } from 'styled-components';
import { AddButtonSize } from './AddButton.model';

interface Props {
  $size: AddButtonSize;
}

// This can be lifted to a theme
const colors = {
  border: '#1F2937',
  backGround: '#CBD5E0',
  iconStroke: '#1F2937',
  BackGroundHover: '#dbe2e9',
}

const SizesToMeasures: Record<AddButtonSize, number> = {
  large: 35,
  small: 15,
  medium: 25,
};

const AddButtonStyled = styled.button<Props>(({ $size }): CSSObject => {
  const { border, backGround, iconStroke, BackGroundHover } = colors;

  return {
    display: 'flex',
    borderRadius: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    maxHeight: 'max-content',
    transition: '.2s all ease',
    backgroundColor: backGround,
    border: `1px solid ${border}`,
    width: SizesToMeasures[$size],
    height: SizesToMeasures[$size],

    'svg': {
      stroke: iconStroke,
      minWidth: SizesToMeasures[$size] / 2,
      minHeight: SizesToMeasures[$size] / 2
    },
    '&:hover': {
      backgroundColor: BackGroundHover
    }
  };
});

export default AddButtonStyled;
