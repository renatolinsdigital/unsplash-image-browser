import styled, { CSSObject } from 'styled-components';
import AnchorProps from './AnchorStyled.model';

const AnchorStyled = styled.a<AnchorProps>((
  {
    color = '#1D4ED8', // TODO: Should be picked from a theme
    hoverColor = '#1E3A8A', // TODO: Should be picked from a theme
    paddingTop = 2,
    paddingLeft = 4,
    paddingRight = 4,
    paddingBottom = 2,
    fontSize = 'inherit'
  }
): CSSObject => {

  return {
    color,
    fontSize,
    paddingTop,
    paddingLeft,
    paddingRight,
    paddingBottom,
    lineHeight: 1.2, // TODO: Should be picked from a theme
    cursor: 'pointer',
    transition: '.2s all ease',

    ':hover': {
      color: hoverColor,
    },
  };
});

export default AnchorStyled;
