import React from 'react';
import BoxStyled from '../BoxStyled/BoxStyled';
import { TextInputProps } from './TextInput.model';
import { ReactInputEvent } from '../../models';
import KeyboardKeys from './../../models/KeyboardKeys.enum';
import { TextInputStyled, TextInputContainerStyled } from './TextInput.styled';

function TextInput(
  {
    id,
    name,
    value,
    flex = 1,
    maxWidth,
    minWidth,
    maxHeight,
    minHeight,

    onKeyUp,
    onChange,
    onKeyDown,
    onKeyPress,
    onENTERKeyPress,

    leftIcon,
    rightIcon,
    maxLength,
    isDisabled,

    marginTop = 0,
    marginLeft = 0,
    marginRight = 0,
    marginBottom = 0,

    paddingTop = 10,
    paddingLeft = 12,
    paddingRight = 12,
    paddingBottom = 10,

    isReadOnly,
    textColor = '#1F2937', // TODO: This can be lifted to a theme
    fontSize = '1rem', // TODO: This can be lifted to a theme
    fontWeight = 'normal', // TODO: This can be lifted to a theme
    placeHolderColor = '#9CA3AF', // TODO: This can be lifted to a theme
    placeHolder = 'Type here',
  }: TextInputProps) {

  const handleOnChange = (event: ReactInputEvent) => {
    if (onChange) onChange(event);
  }

  const handleKeyUp = (event: ReactInputEvent) => {
    if (onKeyUp) onKeyUp(event);
  }

  const handleKeyDown = (event: ReactInputEvent) => {
    if (onKeyDown) onKeyDown(event);
  }

  const handleKeyPress = (event: ReactInputEvent) => {
    if (onKeyPress) onKeyPress(event);
    const key = event.key || event.keyCode || event.which;
    if ((key === 'Enter' || key === KeyboardKeys.ENTER) && onENTERKeyPress) {
      event.stopPropagation();
      event.preventDefault();
      onENTERKeyPress();
    }
  }

  return (
    <TextInputContainerStyled
      flex='none'
      maxWidth={maxWidth}
      minWidth={minWidth}
      maxHeight={maxHeight}
      minHeight={minHeight}
      marginTop={marginTop}
      marginLeft={marginLeft}
      marginRight={marginRight}
      marginBottom={marginBottom}
    >
      <BoxStyled
        left={10}
        position='absolute'
        isStretched={false}
        top="calc(50% - 10px)"
      >
        {leftIcon}
      </BoxStyled>
      <TextInputStyled
        id={id}
        flex={1}
        type="text"
        name={name}
        value={value}
        maxWidth={maxWidth}
        minWidth={minWidth}
        fontSize={fontSize}
        readOnly={isReadOnly}
        textColor={textColor}
        maxHeight={maxHeight}
        minHeight={minHeight}
        maxLength={maxLength}
        onKeyUp={handleKeyUp}
        disabled={isDisabled}
        fontWeight={fontWeight}
        paddingTop={paddingTop}
        onKeyDown={handleKeyDown}
        onChange={handleOnChange}
        paddingLeft={paddingLeft}
        placeholder={placeHolder}
        paddingRight={paddingRight}
        onKeyPress={handleKeyPress}
        paddingBottom={paddingBottom}
        placeHolderColor={placeHolderColor}
        isLeftIconRendered={leftIcon !== undefined}
        isRightIconRendered={rightIcon !== undefined}
      />
      <BoxStyled
        right={10}
        position='absolute'
        isStretched={false}
        top="calc(50% - 10px)"
      >
        {rightIcon}
      </BoxStyled>
    </TextInputContainerStyled>
  )
}

export default TextInput;
