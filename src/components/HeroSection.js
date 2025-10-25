import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPhone } from 'react-icons/fi';

const HeroContainer = styled.section`
  background: linear-gradient(135deg, 
    rgba(37, 99, 235, 0.95), 
    rgba(22, 163, 74, 0.95)
  ), url('/images/hero-bg.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: ${window.innerWidth <= 768 ? 'scroll' : 'fixed'};
  min-height: 100vh;
  display: flex;
  align-items: center;
  color: white;
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    background-attachment: scroll;
    min-height: 90vh;
    padding: 2rem 0;
  }
  
  @media (max-width: 480px) {
    min-height: 80vh;
    padding: 1.5rem 0;
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  z-index: 2;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
    padding: 0 1.5rem;
  }
  
  @media (max-width: 480px) {
    gap: 1.5rem;
    padding: 0 1rem;
  }
`;

const HeroText = styled.div`
  h1 {
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    line-height: 1.1;
    color: white;
    
    @media (max-width: 768px) {
      font-size: 2.5rem;
      line-height: 1.2;
    }
    
    @media (max-width: 480px) {
      font-size: 2rem;
      line-height: 1.3;
      margin-bottom: 0.75rem;
    }
    
    .highlight {
      background: linear-gradient(135deg, #fbbf24, #f59e0b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }
  
  p {
    font-size: 1.25rem;
    margin-bottom: 2rem;
    color: #e5e7eb;
    line-height: 1.6;
    
    @media (max-width: 768px) {
      font-size: 1.1rem;
      margin-bottom: 1.5rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1rem;
      margin-bottom: 1.25rem;
      line-height: 1.5;
    }
  }
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }
  
  @media (max-width: 480px) {
    gap: 0.5rem;
    margin-bottom: 1rem;
  }
`;

const PrimaryButton = styled(Link)`
  background: linear-gradient(135deg, var(--primary-orange), var(--dark-orange));
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(234, 88, 12, 0.3);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(234, 88, 12, 0.4);
  }
  
  @media (max-width: 768px) {
    padding: 0.875rem 1.75rem;
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    padding: 0.75rem 1.5rem;
    font-size: 0.9rem;
  }
`;

const SecondaryButton = styled(Link)`
  background: rgba(255, 255, 255, 0.1);
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  border: 2px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-3px);
  }
  
  @media (max-width: 768px) {
    padding: 0.875rem 1.75rem;
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    padding: 0.75rem 1.5rem;
    font-size: 0.9rem;
  }
`;

const HeroStats = styled.div`
  display: flex;
  gap: 2rem;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const StatItem = styled.div`
  text-align: center;
  
  .number {
    font-size: 2rem;
    font-weight: 700;
    color: #fbbf24;
    display: block;
  }
  
  .label {
    font-size: 0.9rem;
    color: #d1d5db;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
`;

const HeroVisual = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ProductShowcase = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  transform: perspective(1000px) rotateY(-15deg);
  
  @media (max-width: 768px) {
    transform: none;
    grid-template-columns: repeat(3, 1fr);
  }
`;

const ProductCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    background: rgba(255, 255, 255, 0.15);
  }
  
  .product-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
  
  .product-name {
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: white;
  }
  
  .product-desc {
    font-size: 0.85rem;
    color: #d1d5db;
  }
`;

const FloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
`;

const FloatingElement = styled(motion.div)`
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  backdrop-filter: blur(10px);
`;

const HeroSection = () => {
  return (
    <HeroContainer>
      <FloatingElements>
        <FloatingElement
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 360],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            width: '100px',
            height: '100px',
            top: '20%',
            left: '10%',
          }}
        />
        <FloatingElement
          animate={{
            y: [20, -20, 20],
            rotate: [360, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            width: '60px',
            height: '60px',
            top: '60%',
            right: '15%',
          }}
        />
        <FloatingElement
          animate={{
            y: [-15, 15, -15],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            width: '80px',
            height: '80px',
            bottom: '20%',
            left: '20%',
          }}
        />
      </FloatingElements>
      
      <HeroContent>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <HeroText>
            <h1>
              Your Trusted <span className="highlight">Wholesale</span> Partner
            </h1>
            <p>
              S.A. ENTERPRISES - Authorised dealer for premium FMCG brands. 
              We provide genuine products, competitive wholesale prices, and 
              reliable service to retailers across Chennai.
            </p>
            
            <HeroButtons>
              <PrimaryButton to="/products">
                View Products <FiArrowRight />
              </PrimaryButton>
              <SecondaryButton to="/inquiry">
                <FiPhone /> Get Quote
              </SecondaryButton>
            </HeroButtons>
            
            <HeroStats>
              <StatItem>
                <span className="number">500+</span>
                <span className="label">Happy Clients</span>
              </StatItem>
              <StatItem>
                <span className="number">5+</span>
                <span className="label">Trusted Brands</span>
              </StatItem>
              <StatItem>
                <span className="number">10+</span>
                <span className="label">Years Experience</span>
              </StatItem>
            </HeroStats>
          </HeroText>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <HeroVisual>
            <ProductShowcase>
              <ProductCard
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="product-icon">💧</div>
                <div className="product-name">Bisleri Water</div>
                <div className="product-desc">Premium packaged drinking water</div>
              </ProductCard>
              
              <ProductCard
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="product-icon">🌾</div>
                <div className="product-name">Naga Grocery</div>
                <div className="product-desc">Quality food & grocery items</div>
              </ProductCard>
              
              <ProductCard
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="product-icon">🌶️</div>
                <div className="product-name">LG Spices</div>
                <div className="product-desc">Authentic spices & masala</div>
              </ProductCard>
              
              <ProductCard
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="product-icon">🕯️</div>
                <div className="product-name">Incense Sticks</div>
                <div className="product-desc">Premium fragrant varieties</div>
              </ProductCard>
            </ProductShowcase>
          </HeroVisual>
        </motion.div>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroSection;