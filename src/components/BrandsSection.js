import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { brandsData } from '../data/productsData';

const BrandsContainer = styled.section`
  padding: 4rem 0;
  background: white;
`;

const BrandsContent = styled.div`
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
    background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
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

const BrandsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const BrandCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  border: 1px solid #f1f5f9;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-lg);
  }
`;

const BrandHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const BrandLogo = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  background: ${props => props.color || 'var(--primary-blue)'};
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: white;
    border-radius: inherit;
  }
`;

const BrandInfo = styled.div`
  h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: var(--text-dark);
  }
  
  p {
    color: var(--text-light);
    font-size: 0.9rem;
    margin: 0;
  }
`;

const ProductCount = styled.div`
  background: var(--bg-light);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  color: var(--text-light);
  text-align: center;
  margin-bottom: 1.5rem;
`;

const ProductSample = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const ProductTag = styled.span`
  background: ${props => props.color}20;
  color: ${props => props.color};
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const ViewProductsButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${props => props.color || 'var(--primary-blue)'};
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  transition: all 0.3s ease;
  text-decoration: none;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px ${props => props.color}40;
  }
`;

const BrandsSection = () => {
  return (
    <BrandsContainer>
      <BrandsContent>
        <SectionHeader>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Trusted Brands
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            We are authorized wholesale dealers for these premium FMCG brands, 
            ensuring genuine products and competitive wholesale pricing.
          </motion.p>
        </SectionHeader>
        
        <BrandsGrid>
          {brandsData.map((brand, index) => (
            <BrandCard
              key={brand.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <BrandHeader>
                <BrandLogo color={brand.color}>
                  {brand.logo ? (
                    <img 
                      src={`${process.env.PUBLIC_URL}${brand.logo}`} 
                      alt={`${brand.name} Logo`} 
                    />
                  ) : (
                    brand.name.charAt(0)
                  )}
                </BrandLogo>
                <BrandInfo>
                  <h3>{brand.name}</h3>
                  <p>{brand.description}</p>
                </BrandInfo>
              </BrandHeader>
              
              <ProductCount>
                {brand.products.length} Products Available
              </ProductCount>
              
              <ProductSample>
                {brand.products.slice(0, 3).map((product, idx) => (
                  <ProductTag key={idx} color={brand.color}>
                    {product.variant}
                  </ProductTag>
                ))}
                {brand.products.length > 3 && (
                  <ProductTag color={brand.color}>
                    +{brand.products.length - 3} more
                  </ProductTag>
                )}
              </ProductSample>
              
              <ViewProductsButton to="/products" color={brand.color}>
                View All Products →
              </ViewProductsButton>
            </BrandCard>
          ))}
        </BrandsGrid>
      </BrandsContent>
    </BrandsContainer>
  );
};

export default BrandsSection;