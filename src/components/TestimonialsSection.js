import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { testimonialsData } from '../data/productsData';

const TestimonialsContainer = styled.section`
  padding: 4rem 0;
  background: white;
`;

const TestimonialsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-orange), var(--primary-blue));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  p {
    font-size: 1.1rem;
    color: var(--text-light);
    max-width: 600px;
    margin: 0 auto;
  }
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const TestimonialCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  border: 1px solid #f1f5f9;
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, var(--primary-orange), var(--primary-blue));
    border-radius: 20px 20px 0 0;
  }
`;

const QuoteIcon = styled.div`
  color: var(--primary-orange);
  font-size: 2rem;
  margin-bottom: 1rem;
  opacity: 0.7;
  
  &::before {
    content: '"';
    font-family: serif;
    font-size: 3rem;
    line-height: 1;
  }
`;

const TestimonialText = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text-dark);
  margin-bottom: 1.5rem;
  font-style: italic;
`;

const StarRating = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-bottom: 1rem;
  
  svg {
    color: #fbbf24;
    font-size: 1.1rem;
  }
`;

const CustomerInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CustomerAvatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 1.2rem;
`;

const CustomerDetails = styled.div`
  h4 {
    margin: 0 0 0.25rem 0;
    font-size: 1.1rem;
    color: var(--text-dark);
  }
  
  .business {
    font-size: 0.9rem;
    color: var(--primary-blue);
    font-weight: 500;
    margin-bottom: 0.25rem;
  }
  
  .location {
    font-size: 0.8rem;
    color: var(--text-light);
  }
`;

const TrustIndicators = styled.div`
  margin-top: 3rem;
  padding: 2rem;
  background: var(--bg-light);
  border-radius: 20px;
  text-align: center;
`;

const TrustGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const TrustItem = styled.div`
  h3 {
    font-size: 1.2rem;
    color: var(--text-dark);
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }
  
  p {
    color: var(--text-light);
    margin: 0;
    font-size: 0.9rem;
  }
  
  .icon {
    font-size: 1.5rem;
  }
`;

const TestimonialsSection = () => {
  return (
    <TestimonialsContainer>
      <TestimonialsContent>
        <SectionHeader>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Don't just take our word for it. Here's what our valued wholesale 
            partners have to say about our service and product quality.
          </motion.p>
        </SectionHeader>
        
        <TestimonialsGrid>
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <QuoteIcon />
              
              <TestimonialText>
                "{testimonial.comment}"
              </TestimonialText>
              
              <StarRating>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} fill="currentColor" />
                ))}
              </StarRating>
              
              <CustomerInfo>
                <CustomerAvatar>
                  {testimonial.name.charAt(0)}
                </CustomerAvatar>
                <CustomerDetails>
                  <h4>{testimonial.name}</h4>
                  <div className="business">{testimonial.business}</div>
                  <div className="location">{testimonial.location}</div>
                </CustomerDetails>
              </CustomerInfo>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>
        
        <TrustIndicators>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{ 
              fontSize: '1.8rem', 
              marginBottom: '1rem',
              background: 'linear-gradient(135deg, var(--primary-blue), var(--primary-green))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Why Choose S.A. ENTERPRISES?
          </motion.h3>
          
          <TrustGrid>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <TrustItem>
                <h3><span className="icon">✅</span> Genuine Products</h3>
                <p>100% authentic products from authorized brands</p>
              </TrustItem>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <TrustItem>
                <h3><span className="icon">🚚</span> Fast Delivery</h3>
                <p>Quick and reliable delivery across Chennai</p>
              </TrustItem>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <TrustItem>
                <h3><span className="icon">💰</span> Best Prices</h3>
                <p>Competitive wholesale rates for bulk orders</p>
              </TrustItem>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <TrustItem>
                <h3><span className="icon">🎧</span> 24/7 Support</h3>
                <p>Always available to assist with your orders</p>
              </TrustItem>
            </motion.div>
          </TrustGrid>
        </TrustIndicators>
      </TestimonialsContent>
    </TestimonialsContainer>
  );
};

export default TestimonialsSection;