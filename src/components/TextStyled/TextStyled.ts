import styled, { CSSObject } from 'styled-components';
import TextProps from './TextStyled.model';

const TextStyled = styled.span<TextProps>(
  ({
    flex = 1,
    maxWidth,
    minWidth,
    maxHeight,
    minHeight,
    textAlign,
    isBold = false,
    lineHeight = 1.2,
    fontSize = '1rem',

    marginTop = 0,
    marginLeft = 0,
    marginRight = 0,
    marginBottom = 0,

    paddingTop = 8,
    paddingLeft = 12,
    paddingRight = 12,
    paddingBottom = 8,

    color = '#1F2937',
    isFlexible = false,
    wordWrap = 'normal',
    isStretched = false,
    hoverBackgroundColor,
    isInUpperCase = false,

    cursor = 'default',
    overflowX = 'visible',
    overflowY = 'visible',
    alignItems = 'center',
    fontFamily = 'inherit',
    justifyContent = 'flex-start',
  }): CSSObject => ({
    color,
    cursor,
    fontSize,
    wordWrap,
    overflowX,
    overflowY,

    maxHeight,
    minHeight,
    alignItems,
    lineHeight,
    fontFamily,

    paddingTop,
    paddingLeft,
    paddingRight,
    paddingBottom,

    marginTop,
    marginLeft,
    marginRight,
    marginBottom,

    textAlign,
    justifyContent,
    borderRadius: 4,
    hoverBackgroundColor,
    transition: 'all .2s ease',

    flex: isStretched ? flex : 'none',
    width: isStretched ? '100%' : 'auto',
    height: isStretched ? '100%' : 'auto',
    maxWidth: maxWidth ? maxWidth : '100%',
    display: isFlexible ? 'flex' : 'inline',

    fontWeight: isBold ? 'bold' : 'normal',
    minWidth: isStretched ? 'max-content' : minWidth,
    textTransform: isInUpperCase ? 'uppercase' : 'none',
    '&:hover': { backgroundColor: hoverBackgroundColor },
  }),
);

export default TextStyled;
