import React, { useState } from 'react'
import styled from 'styled-components'

const FaqSection = styled.section`
  padding: 80px 24px;
  background: #f4f6f8;

  @media (max-width: 768px) {
    padding: 60px 16px;
  }

  @media (max-width: 480px) {
    padding: 40px 12px;
  }
`

const FaqContainer = styled.div`
  max-width: 900px;
  margin: auto;
  width: 100%;
`

const FaqTitle = styled.h1`
  text-align: center;
  margin-bottom: 60px;
  font-size: 2.5rem;
  color: #222;

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 40px;
  }

  @media (max-width: 480px) {
    font-size: 1.75rem;
    margin-bottom: 30px;
  }
`

const FaqItem = styled.div`
  border-radius: 10px;
  margin-bottom: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  }
`

const Question = styled.div`
  padding: 20px 24px;
  background: #A8BBA3;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.3s ease;

  &:hover {
    background: #2aaf5dff;
  }

  @media (max-width: 768px) {
    padding: 16px 20px;
    font-size: 0.95rem;
  }

  @media (max-width: 480px) {
    padding: 14px 16px;
    font-size: 0.9rem;
  }
`

const Answer = styled.div`
  padding: 20px 24px;
  background: #fafafa;
  border-top: 1px solid #e0e0e0;
  color: #555;
  line-height: 1.6;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    padding: 16px 20px;
    font-size: 0.95rem;
  }

  @media (max-width: 480px) {
    padding: 14px 16px;
    font-size: 0.9rem;
  }
`

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      q: 'What makes you different?',
      a: 'We deliver accurate, detailed, and industry-specific estimates for electrical, mechanical, civil, and construction projects, helping contractors bid with confidence.'
    },
    {
      q: 'Do you handle international projects?',
      a: 'Yes, we serve clients in the USA, UK, Canada, and beyond.'
    },
    {
      q: 'What types of projects do you cover?',
      a: 'Residential, commercial, industrial, renovations, and infrastructure projects.'
    },
    {
      q: 'Can you provide estimates without full drawings?',
      a: 'Yes, we can create preliminary estimates using sketches or project details.'
    },
    {
      q: 'How is pricing handled?',
      a: 'We offer flat-rate pricing with complete transparency before starting.'
    },
    {
      q: 'How fast can I receive an estimate?',
      a: 'Turnaround depends on project size and scope, but we prioritize fast and accurate delivery to help you stay on schedule and make informed decisions quickly.'
    }
  ]

  return (
    <FaqSection id="faq">
      <FaqContainer>
        <FaqTitle>Frequently Asked Questions</FaqTitle>

        {faqs.map((item, index) => (
          <FaqItem key={index}>
            <Question
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              {item.q}
              <span>{openIndex === index ? '−' : '+'}</span>
            </Question>

            {openIndex === index && <Answer>{item.a}</Answer>}
          </FaqItem>
        ))}
      </FaqContainer>
    </FaqSection>
  )
}

export default Faq
