import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const FooterContainer = styled.footer`
  background-color: #000; 
`

export const FooterWrap = styled.div`
  padding: 48px 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
`

export const FooterLinkContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  width: 100%;
`

export const FooterLinkWrapper = styled.div`
  display: flex;

  @media screen and (max-width: 820px) {
    flex-direction: column;
    align-items: center;
  }
`

export const FooterImage = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  margin: 0 40px 16px 0;
  position: relative;
  top: -20px; 
  width: 260px;

  img {
    width: 220px; /
    height: auto;
  }

  @media screen and (max-width: 1024px) {
    img {
      width: 180px;
    }
  }

  @media screen and (max-width: 820px) {
    top: 0;
    justify-content: center;
    width: 100%;

    img {
      width: 160px;
    }
  }
`

export const FooterLinkItems = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 3px;
  text-align: left;
  width: 250px; 
  box-sizing: border-box;
  color: #fff;

  @media screen and (max-width: 420px) {
    margin: 0;
    padding: 10px;
    width: 100%;
  }
`


export const FooterLinkTitle = styled.h1`
  font-size: 20px;
  margin-bottom: 16px;
  color: #fff;
`

export const FooterLink = styled(Link)`
  color: #fff;
  text-decoration: none;
  margin-bottom: 12px;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 12px;

  svg {
    font-size: 18px;
    min-width: 18px;
  }

  &:hover {
    color: #01bf71;
    transition: 0.3s ease-out;
  }
`

export const SocialMedia = styled.section`
  max-width: 1000px;
  width: 100%;
`

export const SocialMediaWrap = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1100px;
  margin: 40px auto 0 auto;

  @media screen and (max-width: 820px) {
    flex-direction: column;
    gap: 20px;
  }
`

export const SocialLogo = styled(Link)`
  color: #fff;
  cursor: pointer;
  text-decoration: none;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  font-weight: bold;
`

export const WebsiteRights = styled.small`
  color: #fff;
  margin-bottom: 16px;
  text-align: center;
`

export const SocialIcons = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 140px;
`

export const SocialIconLink = styled.a`
  color: #fff;
  font-size: 26px;

  &:hover {
    color: #01bf71;
    transition: 0.3s ease-out;
  }
`
