import React from 'react';
import PhotoDetailsProps from './PhotoDetails.model';
import BoxStyled from '../BoxStyled/BoxStyled';
import TextStyled from '../TextStyled/TextStyled';
import Link from '../Link/Link';

function PhotoDetails({ firstName = '', lastName = '', username = '' }: PhotoDetailsProps) {
  return (
    <BoxStyled
      isStretched={false}
      justifyContent='flex-start'
    >
      <TextStyled
        color='white'
        fontSize={10}
        minWidth='100%'
        paddingLeft={4}
        paddingRight={0}
        textAlign='center'
      >Photo by
        <Link
          fontSize={10}
          color='white'
          isOpeningInNewTab
          hoverColor='#DBEAFE'
          label={`${firstName} ${lastName}`}
          location={`https://unsplash.com/@${username}?utm_source=polotno&utm_medium=referral`}
        />on<Link
          fontSize={10}
          color='white'
          label='Unsplash'
          isOpeningInNewTab
          hoverColor='#DBEAFE'
          location='https://unsplash.com/?utm_source=polotno&utm_medium=referral'
        />
      </TextStyled>
    </BoxStyled>
  )
};

export default PhotoDetails;
