import React from 'react'
import {
  InfoContainer,
  InfoWrapper,
  InfoRow,
  Column1,
  Column2,
  TextWrapper,
  TopLine,
  Heading,
  Subtitle,
  BtnWrap,
  ImgWrap,
  Img
} from './InfoElements'
import { Button } from '../../Utilities/ButtonElements'

const InfoSection = ({
  lightBg,
  id,
  imgStart,
  topLine,
  lightText,
  headline,
  description,
  buttonLabel,
  img,
  alt,
  dark,
  primary,
  darkText,
  marginTop,
  headlineMarginTop, 
  textPaddingTop 
}) => {
  return (
    <InfoContainer
      lightBg={lightBg}
      id={id}
      style={{ marginTop: marginTop ? marginTop : '0px' }}
    >
      <InfoWrapper>
        <InfoRow imgStart={imgStart}>
          <Column1 imgStart={imgStart}>
            <TextWrapper
              style={{ paddingTop: textPaddingTop ? textPaddingTop : '0px' }}
            >
              {topLine && <TopLine>{topLine}</TopLine>}
              <Heading
                lightText={lightText}
                style={{ marginTop: headlineMarginTop ? headlineMarginTop : '0px' }}
              >
                {headline}
              </Heading>
              <Subtitle darkText={darkText}>{description}</Subtitle>
              {buttonLabel && (
                <BtnWrap>
                  <Button to="home" primary={primary} dark={dark}>
                    {buttonLabel}
                  </Button>
                </BtnWrap>
              )}
            </TextWrapper>
          </Column1>

          <Column2>
            <ImgWrap>
              <Img src={img} alt={alt} />
            </ImgWrap>
          </Column2>
        </InfoRow>
      </InfoWrapper>
    </InfoContainer>
  )
}

export default InfoSection
