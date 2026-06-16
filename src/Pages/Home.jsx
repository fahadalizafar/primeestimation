import React, { useState } from 'react'
import Navbar from '../Components/Navbar/Index'
import Sidebar from '../Components/SideBar/Index'
import Hero from '../Components/Hero/Index'
import InfoSection from '../Components/Info/Index'
import Services from '../Components/Services/Index'
import Faq from '../Components/Faq/Faqs'
import { homeObj1, homeObj2, homeObj4, homeObj5, homeObj6 } from '../Components/Info/Data'
import Footer from '../Components/Footer/Index'

const Home = () => {
    const [isOpen, setIsOpen] = useState(false)

    const toggle = () => {
        setIsOpen(!isOpen)
    }

    return (
        <>
            <Sidebar isOpen={isOpen} toggle={toggle} />
            <Navbar toggle={toggle} />
            <Hero />

            <InfoSection {...homeObj1} />
            <InfoSection {...homeObj2} />
            <InfoSection {...homeObj4} />
            <InfoSection {...homeObj5} />
            <InfoSection {...homeObj6} />

            <Services />
            <Faq /> 

            <Footer />
        </>
    )
}

export default Home
