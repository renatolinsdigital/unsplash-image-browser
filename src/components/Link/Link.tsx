import LinkProps from './Link.model';
import AnchorStyled from '../AnchorStyled/AnchorStyled';

function Link(
  {
    color,
    label,
    fontSize,
    location,
    children,
    hoverColor,
    paddingTop,
    paddingLeft,
    paddingRight,
    paddingBottom,
    isOpeningInNewTab,
  }: LinkProps) {
  return (
    <AnchorStyled
      color={color}
      fontSize={fontSize}
      href={`${location}`}
      hoverColor={hoverColor}
      paddingTop={paddingTop}
      paddingLeft={paddingLeft}
      paddingRight={paddingRight}
      paddingBottom={paddingBottom}
      target={isOpeningInNewTab ? '_blank' : '_self'}
    >
      <>
        {label}
        {children}
      </>
    </AnchorStyled>
  );
}

export default Link;
