import styled from 'styled-components'

export const ServicesContainer = styled.div`
height: auto;
display: flex;
flex-direction: column;
justify-content: center;
background:#010606;
padding: 100px 0;

@media screen and (max-width:768px) {
    padding: 80px 0;
}

@media screen and (max-width:480px) {
    padding: 60px 0;
}
`

export const ServicesWrapper = styled.div`
max-width: 1400px;
margin: 0 auto;
display: grid;
grid-template-columns: repeat(3, 1fr);
align-items: stretch;
grid-gap: 32px;
padding: 0 50px;

@media screen and (max-width:1024px) { 
    grid-template-columns: repeat(2, 1fr);
    padding: 0 30px;
}

@media screen and (max-width:768px) { 
    grid-template-columns: 1fr;
    padding: 0 20px;
}
`

export const ServicesCard = styled.div`
background: #fff;
display: flex;
flex-direction: column;
align-items: center;
border-radius: 12px;
min-height: 450px;
padding: 35px;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
transition: all 0.3s ease-in-out;

&:hover {
    transform: translateY(-5px);
    cursor: pointer;
}

@media screen and (max-width:768px) {
    min-height: auto;
}
`

export const ServicesIcon = styled.img`
width: 100%;
max-width: 260px;
height: auto;
margin-bottom: 20px;
object-fit: cover;
border-radius: 8px;

@media screen and (max-width:768px) {
    max-width: 220px;
}

@media screen and (max-width:480px) {
    max-width: 200px;
}
`

export const ServicesH1 = styled.h1`
font-size: 2.5rem;
color: #fff;
margin-bottom: 64px;
text-align: center;

@media screen and (max-width:768px) {
    font-size: 2.2rem;
}

@media screen and (max-width:480px) {
    font-size: 2rem;
}
`

export const ServicesH2 = styled.h2`
font-size: 1.2rem;
margin-bottom: 12px;
text-align: center;
`

export const ServicesP = styled.p`
font-size: 1rem;
text-align: center;
line-height: 1.6;

@media screen and (max-width:480px) {
    font-size: 0.95rem;
}
`
