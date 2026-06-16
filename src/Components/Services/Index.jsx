import React from 'react'
import {
    ServicesContainer,
    ServicesCard,
    ServicesH1,
    ServicesH2,
    ServicesP,
    ServicesWrapper,
    ServicesIcon
} from './ServiceElements'
import Icon1 from '../../Images/takeoff.jpg'
import Icon2 from '../../Images/electrical.jpg'
import Icon3 from '../../Images/mechanical.jpg'

const Services = () => {
    return (
        <>
            <ServicesContainer id="services">
                <ServicesH1>Our Services</ServicesH1>
                <ServicesWrapper>
                    <ServicesCard>
                        <ServicesIcon src={Icon1} />
                        <ServicesH2>Take-Off Estimating</ServicesH2>
                        <ServicesP>We provide accurate quantity takeoffs for materials, labor, and equipment across residential, commercial, industrial, electrical, MEP, and civil projects. Our takeoffs help contractors save time, reduce errors, and submit competitive bids, whether you have full or partial plans.</ServicesP>
                    </ServicesCard>
                    <ServicesCard>
                        <ServicesIcon src={Icon2} />
                        <ServicesH2>Electrical Estimating</ServicesH2>
                        <ServicesP>We provide accurate takeoffs and cost estimates for electrical systems in residential, commercial, and industrial projects. From wiring and panels to lighting and power, we help contractors plan effectively, reduce risk, and bid confidently.</ServicesP>
                    </ServicesCard>
                    <ServicesCard>
                        <ServicesIcon src={Icon3} />
                        <ServicesH2>Mechnical Estimating</ServicesH2>
                        <ServicesP>We provide detailed takeoffs and cost estimates for mechanical systems, including HVAC, plumbing, and piping, across residential, commercial, and industrial projects. Our estimates help contractors save time, reduce errors, and bid confidently.</ServicesP>
                    </ServicesCard>
                </ServicesWrapper>
            </ServicesContainer>
        </>
    )
}

export default Services
