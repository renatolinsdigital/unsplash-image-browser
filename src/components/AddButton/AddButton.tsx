import AddButtonStyled from './AddButton.styled';
import { AddButtonProps } from './AddButton.model';

function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="2" />
      <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function AddButton({ onClick, size = 'small' }: AddButtonProps) {
  const onButtonClick = () => {
    if (onClick) onClick();
  };

  return (
    <AddButtonStyled onClick={onButtonClick} $size={size}>
      <PlusIcon />
    </AddButtonStyled>
  );
}

export default AddButton;
