import styled, { CSSObject } from 'styled-components';
import { TextInputContainerStyledProps, TextInputStyledProps } from './TextInput.model';

export const TextInputContainerStyled = styled.div<TextInputContainerStyledProps>((
  {
    flex,
    maxWidth,
    minWidth,
    maxHeight,
    minHeight,
    marginTop,
    marginLeft,
    marginRight,
    marginBottom,
  }
): CSSObject => {
  return {
    flex,
    maxWidth,
    minWidth,
    maxHeight,
    minHeight,
    marginTop,
    marginLeft,
    marginRight,
    marginBottom,
    width: '100%',
    display: 'flex',
    position: 'relative',

    'svg': {
      width: 18,
      height: 18
    },
  };
});

export const TextInputStyled = styled.input<TextInputStyledProps>((
  {
    flex,
    textColor,
    fontSize,
    maxWidth,
    minWidth,
    maxHeight,
    minHeight,
    fontWeight,
    paddingTop,
    paddingLeft,
    paddingRight,
    paddingBottom,
    placeHolderColor,
    isLeftIconRendered,
    isRightIconRendered,
  }
): CSSObject => {

  const parsedPaddingLeft =
    typeof paddingLeft === 'number'
      ? `${paddingLeft}px`
      : paddingLeft;

  const parsedPaddingRight =
    typeof paddingRight === 'number'
      ? `${paddingRight}px`
      : paddingRight;

  return {
    flex,
    fontSize,
    maxWidth,
    minWidth,
    maxHeight,
    minHeight,
    fontWeight,
    paddingTop,
    paddingBottom,
    display: 'flex',
    color: textColor,
    paddingLeft: isLeftIconRendered ? `calc(${parsedPaddingLeft} + 22px)` : paddingLeft,
    paddingRight: isRightIconRendered ? `calc(${parsedPaddingRight} + 20px)` : paddingRight,

    '&::placeholder': { /* Chrome, Firefox, Opera, Safari 10.1+ */
      color: placeHolderColor,
      opacity: 1 /* Firefox */
    },
    '&:-ms-input-placeholder': { /* Internet Explorer 10-11 */
      color: placeHolderColor
    },
    '&::-ms-input-placeholder': { /* Microsoft Edge */
      color: placeHolderColor
    }
  };
});





