import React, { useState } from 'react'
import {
  HeroContainer,
  HeroBg,
  HeroContent,
  HeroP,
  HeroTitle,
  HeroBtnWrapper,
  ArrowForward,
  ArrowRight
} from '../Hero/HeroElements'
import { Button } from '../../Utilities/ButtonElements'
import FrontImage from '../../Images/Front.jpg'

const Hero = () => {
  const [hover, setHover] = useState(false)

  const onHover = () => {
    setHover(!hover)
  }

  return (
    <HeroContainer id="home">
      <HeroBg
        style={{
          backgroundImage: `url(${FrontImage})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition:
            window.innerWidth < 480 ? 'center 40%' : 'center 25%'
        }}
      />

      <HeroContent>
        <HeroTitle>
          Your Trusted Partner for Professional Cost Estimation Services
        </HeroTitle>

        <HeroP>
          We deliver accurate takeoffs and cost estimates for projects in USA,
          UK, Canada and international clients, helping contractors bid with
          confidence.
        </HeroP>

        <HeroBtnWrapper>
          <Button
            to="about"          
            smooth={true}
            duration={500}
            spy={true}
            exact="true"
            offset={-80}
            onMouseEnter={onHover}
            onMouseLeave={onHover}
            primary="true"
            dark="true"
          >
            Get Started {hover ? <ArrowForward /> : <ArrowRight />}
          </Button>
        </HeroBtnWrapper>
      </HeroContent>
    </HeroContainer>
  )
}

export default Hero
