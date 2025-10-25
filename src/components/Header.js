import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiPhone, FiMail } from 'react-icons/fi';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: ${props => props.scrolled ? 'rgba(255, 255, 255, 0.95)' : 'var(--white)'};
  backdrop-filter: blur(10px);
  box-shadow: ${props => props.scrolled ? 'var(--shadow-lg)' : 'var(--shadow)'};
  z-index: 1000;
  transition: all 0.3s ease;
`;

const TopBar = styled.div`
  background: linear-gradient(135deg, var(--primary-blue), var(--dark-blue));
  color: white;
  padding: 0.5rem 0;
  font-size: 0.875rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const TopBarContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const ContactInfo = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const NavContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  
  @media (max-width: 768px) {
    padding: 0.75rem 1rem;
  }
  
  @media (max-width: 480px) {
    padding: 0.5rem 1rem;
  }
`;

const Logo = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-decoration: none;
  
  @media (max-width: 480px) {
    align-items: center;
  }
`;

const LogoTitle = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.3rem;
    text-align: center;
  }
`;

const LogoSubtitle = styled.p`
  font-size: 0.75rem;
  color: var(--text-light);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1px;
  
  @media (max-width: 768px) {
    font-size: 0.7rem;
  }
  
  @media (max-width: 480px) {
    font-size: 0.65rem;
    text-align: center;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  color: var(--text-dark);
  font-weight: 500;
  position: relative;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--primary-blue);
  }
  
  &.active {
    color: var(--primary-blue);
    
    &::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
      border-radius: 1px;
    }
  }
`;

const InquiryButton = styled.a`
  background: linear-gradient(135deg, var(--primary-orange), var(--dark-orange));
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: var(--shadow);
  text-decoration: none;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  color: var(--text-dark);
  font-size: 1.5rem;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  box-shadow: var(--shadow-lg);
  padding: 2rem 1rem;
  display: none;
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileNavLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const MobileNavLink = styled(Link)`
  color: var(--text-dark);
  font-weight: 500;
  font-size: 1.1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--bg-light);
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--primary-blue);
  }
  
  &.active {
    color: var(--primary-blue);
    font-weight: 600;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/products', label: 'Products' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <HeaderContainer scrolled={scrolled}>
      <TopBar>
        <TopBarContent>
          <ContactInfo>
            <ContactItem>
              <FiPhone />
              <span>9841019524 / 9841230786</span>
            </ContactItem>
            <ContactItem>
              <FiMail />
              <span>Customer Care: <a href="mailto:salmasahul786@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>salmasahul786@gmail.com</a></span>
            </ContactItem>
          </ContactInfo>
          <div>Open: 9 AM – 6 PM | Sunday: Half Day</div>
        </TopBarContent>
      </TopBar>
      
      <NavContainer>
        <Logo to="/">
          <LogoTitle>S.A. ENTERPRISES</LogoTitle>
          <LogoSubtitle>Authorised Wholesale Dealer</LogoSubtitle>
        </Logo>
        
        <NavLinks>
          {navItems.map((item) => (
            <NavLink 
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
            >
              {item.label}
            </NavLink>
          ))}
        </NavLinks>
        
        <InquiryButton href="https://wa.me/919840199524" target="_blank" rel="noopener noreferrer">
          Enquire Now
        </InquiryButton>
        
        <MobileMenuButton 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </MobileMenuButton>
      </NavContainer>
      
      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <MobileNavLinks>
              {navItems.map((item) => (
                <MobileNavLink 
                  key={item.path}
                  to={item.path}
                  className={location.pathname === item.path ? 'active' : ''}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </MobileNavLink>
              ))}
              <a 
                href="https://wa.me/919840199524"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                style={{ 
                  background: 'linear-gradient(135deg, var(--primary-orange), var(--dark-orange))',
                  color: 'white',
                  textAlign: 'center',
                  borderRadius: '25px',
                  padding: '0.75rem 1.5rem',
                  marginTop: '1rem',
                  border: 'none',
                  textDecoration: 'none',
                  display: 'block'
                }}
              >
                Enquire Now
              </a>
            </MobileNavLinks>
          </MobileMenu>
        )}
      </AnimatePresence>
    </HeaderContainer>
  );
};

export default Header;