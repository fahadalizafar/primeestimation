import React, { useEffect, useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { animateScroll as scroll } from 'react-scroll'
import {
  Nav,
  NavbarContainer,
  NavLogo,
  NavLogoImg,
  MobileIcon,
  NavMenu,
  NavItem,
  NavLinks
} from './NavElements'

import Logo from '../../Images/Primelogo.png'

const Navbar = ({ toggle }) => {
  const [scrollNav, setScrollNav] = useState(false)

  const changeNav = () => {
    setScrollNav(window.scrollY >= 80)
  }

  useEffect(() => {
    window.addEventListener('scroll', changeNav)
    return () => window.removeEventListener('scroll', changeNav)
  }, [])

  return (
    <Nav scrollNav={scrollNav}>
      <NavbarContainer>

        
        <NavLogo
          as="div"
          onClick={() => scroll.scrollToTop()}
        >
          <NavLogoImg src={Logo} alt="Prime Cost Estimation Logo" />
        </NavLogo>

        <MobileIcon onClick={toggle}>
          <FaBars />
        </MobileIcon>

        <NavMenu>
          <NavItem>
            <NavLinks to="about" smooth duration={500} spy exact offset={-80}>
              About
            </NavLinks>
          </NavItem>

          <NavItem>
            <NavLinks to="discover" smooth duration={500} spy exact offset={-80}>
              Projects
            </NavLinks>
          </NavItem>

          <NavItem>
            <NavLinks to="services" smooth duration={500} spy exact offset={-80}>
              Services
            </NavLinks>
          </NavItem>

          <NavItem>
            <NavLinks
  to="contact"
  smooth
  duration={500}
  spy
  exact
  offset={-80}
>
  Contact
</NavLinks>

          </NavItem>
        </NavMenu>

      </NavbarContainer>
    </Nav>
  )
}

export default Navbar
