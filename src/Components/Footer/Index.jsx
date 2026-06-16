import React from 'react'
import {
  FooterContainer,
  FooterLink,
  FooterLinkContainer,
  FooterLinkItems,
  FooterLinkTitle,
  FooterLinkWrapper,
  FooterWrap,
  SocialIconLink,
  SocialIcons,
  SocialLogo,
  SocialMedia,
  SocialMediaWrap,
  WebsiteRights,
  FooterImage
} from './FooterElements'

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,  
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt
} from 'react-icons/fa'

import { animateScroll as scroll } from 'react-scroll'
import Prime1 from '../../Images/Prime1.png' 

const Footer = () => {
  const toggleHome = () => {
    scroll.scrollToTop()
  }

  return (
    <FooterContainer id="contact">
      <FooterWrap>

        <FooterLinkContainer>
          <FooterLinkWrapper>

            {/* LEFT SIDE IMAGE */}
            <FooterImage>
              <img src={Prime1} alt="Prime Logo" />
            </FooterImage>

            {/* RESOURCES */}
            <FooterLinkItems style={{ marginRight: '30px' }}>
              <FooterLinkItems>
                <FooterLinkItems>
                  <FooterLink as="p" style={{ fontWeight: 'normal', fontSize: '14px', lineHeight: '1.6' }}>
                    Prime Cost Estimation is a trusted leader in cost estimating, providing reliable services to USA, UK, and Canada clients for over 20 years. We are dedicated to precision, excellence, and helping clients overcome project challenges with confidence.
                  </FooterLink>
                </FooterLinkItems>
              </FooterLinkItems>
            </FooterLinkItems>
          </FooterLinkWrapper>

          <FooterLinkWrapper>

            {/* SERVICES */}
            <FooterLinkItems style={{ marginLeft: '15px' }}>
              <FooterLinkTitle>Services</FooterLinkTitle>
              <FooterLink to="/">Takeoff Estimating</FooterLink>
              <FooterLink to="/">Electrical Estimating</FooterLink>
              <FooterLink to="/">Mechanical Estimating</FooterLink>
              <FooterLink to="/">General Estimating</FooterLink>
            </FooterLinkItems>

            {/* CONTACT US */}
            <FooterLinkItems>
              <FooterLinkTitle>Contact Us</FooterLinkTitle>

              <FooterLink as="a">
                <FaMapMarkerAlt />
                USA
              </FooterLink>

              <FooterLink as="a" href="mailto:primeestimation@gmail.com">
                <FaEnvelope />
                primeestimation@gmail.com
              </FooterLink>

              <FooterLink as="a" href="tel:+1234567890">
                <FaPhoneAlt />
                +1 234 567 890
              </FooterLink>

            </FooterLinkItems>

          </FooterLinkWrapper>
        </FooterLinkContainer>

        {/* SOCIAL SECTION */}
        <SocialMedia>
          <SocialMediaWrap>

            <SocialLogo to="/" onClick={toggleHome} style={{ marginRight: '200px' }}>
              {/* Construction */}
            </SocialLogo>
            
            <WebsiteRights>
              © {new Date().getFullYear()} Copyright Prime Cost Estimating.
            </WebsiteRights>

            <SocialIcons >

              <SocialIconLink href="" aria-label="Facebook">
                <FaFacebook />
              </SocialIconLink>

              <SocialIconLink href="" aria-label="LinkedIn">
                <FaLinkedin /> 
              </SocialIconLink>

              <SocialIconLink href="" aria-label="Instagram">
                <FaInstagram />
              </SocialIconLink>

            </SocialIcons>

          </SocialMediaWrap>
        </SocialMedia>

      </FooterWrap>
    </FooterContainer>
  )
}

export default Footer
