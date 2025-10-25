import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, var(--text-dark), #111827);
  color: white;
  padding: 3rem 0 1rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const FooterSection = styled.div`
  h3 {
    color: white;
    margin-bottom: 1rem;
    font-size: 1.2rem;
  }
  
  p, a {
    color: #d1d5db;
    margin-bottom: 0.5rem;
    transition: color 0.3s ease;
  }
  
  a:hover {
    color: var(--primary-blue);
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
  
  svg {
    color: var(--primary-orange);
    flex-shrink: 0;
  }
`;

const QuickLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const QuickLink = styled(Link)`
  color: #d1d5db;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--primary-blue);
    transform: translateX(5px);
  }
`;

const BrandsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const BrandItem = styled.div`
  color: #d1d5db;
  font-size: 0.9rem;
  
  &::before {
    content: '•';
    color: var(--primary-green);
    margin-right: 0.5rem;
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #374151;
  margin-top: 2rem;
  padding-top: 1rem;
  text-align: center;
  color: #9ca3af;
  font-size: 0.875rem;
`;

const CompanyLogo = styled.div`
  margin-bottom: 1rem;
  
  h3 {
    background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #d1d5db;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <CompanyLogo>
            <h3>S.A. ENTERPRISES</h3>
            <p>Authorised Wholesale Dealer</p>
          </CompanyLogo>
          <p>
            Your trusted partner for genuine FMCG and packaged goods. 
            We provide quality products with reliable service to retailers 
            and businesses across Chennai.
          </p>
          <div style={{ marginTop: '1rem' }}>
            <p><strong>Proprietor:</strong> I. Sahul Ameed</p>
          </div>
        </FooterSection>

        <FooterSection>
          <h3>Contact Information</h3>
          <ContactItem>
            <FiPhone />
            <div>
              <div>9841019524</div>
              <div>9841230786</div>
            </div>
          </ContactItem>
          <ContactItem>
            <FiMail />
            <div>Customer Care: <a href="mailto:salmasahul786@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>salmasahul786@gmail.com</a></div>
          </ContactItem>
          <ContactItem>
            <FiMapPin />
            <div>
              No. 257, 7th Main Road,<br />
              Shanthi Colony, AH-Block,<br />
              Anna Nagar, Chennai – 600040
            </div>
          </ContactItem>
          <ContactItem>
            <FiClock />
            <div>
              <div>Mon-Sat: 9 AM – 6 PM</div>
              <div>Sunday: Half Day</div>
            </div>
          </ContactItem>
        </FooterSection>

        <FooterSection>
          <h3>Quick Links</h3>
          <QuickLinks>
            <QuickLink to="/">Home</QuickLink>
            <QuickLink to="/about">About Us</QuickLink>
            <QuickLink to="/products">Products</QuickLink>
            <QuickLink to="/contact">Contact</QuickLink>
            <QuickLink to="/inquiry">Request Quote</QuickLink>
          </QuickLinks>
        </FooterSection>

        <FooterSection>
          <h3>Our Brands</h3>
          <BrandsList>
            <BrandItem>Bisleri - Packaged Drinking Water</BrandItem>
            <BrandItem>Bailey - Water Products</BrandItem>
            <BrandItem>Naga - Grocery & Food Products</BrandItem>
            <BrandItem>LG - Spices & Masala</BrandItem>
            <BrandItem>Sugandha Swarna - Incense Sticks</BrandItem>
          </BrandsList>
        </FooterSection>
      </FooterContent>

      <FooterBottom>
        <p>
          © 2024 S.A. ENTERPRISES. All rights reserved. | 
          Designed for wholesale excellence.
        </p>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;