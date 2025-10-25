import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiPhone } from 'react-icons/fi';
import { brandsData } from '../data/productsData';

const FeaturedContainer = styled.section`
  padding: 4rem 0;
  background: var(--bg-light);
  
  @media (max-width: 768px) {
    padding: 3rem 0;
  }
  
  @media (max-width: 480px) {
    padding: 2rem 0;
  }
`;

const FeaturedContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  
  @media (max-width: 768px) {
    padding: 0 1.5rem;
  }
  
  @media (max-width: 480px) {
    padding: 0 1rem;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-green), var(--primary-orange));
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

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
`;

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow-lg);
  }
`;

const ProductImage = styled.div`
  height: 240px;
  background: linear-gradient(135deg, ${props => props.brandColor}20, ${props => props.brandColor}10);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('/images/products/placeholder-pattern.png');
    opacity: 0.1;
  }
  
  img {
    width: auto;
    height: 85%;
    max-width: 85%;
    object-fit: contain;
    position: relative;
    z-index: 1;
    border-radius: 8px;
  }
`;

const ProductInfo = styled.div`
  padding: 1.5rem;
`;

const ProductBrand = styled.div`
  display: inline-block;
  background: ${props => props.brandColor};
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const ProductName = styled.h3`
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
`;

const ProductDetails = styled.div`
  margin-bottom: 1rem;
`;

const DetailItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  
  .label {
    color: var(--text-light);
  }
  
  .value {
    color: var(--text-dark);
    font-weight: 500;
  }
`;

const PriceInfo = styled.div`
  background: var(--bg-light);
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1rem;
  
  .price {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary-green);
    margin-bottom: 0.25rem;
  }
  
  .min-order {
    font-size: 0.8rem;
    color: var(--text-light);
  }
`;

const ProductActions = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const EnquireButton = styled.a`
  flex: 1;
  background: linear-gradient(135deg, var(--primary-orange), var(--dark-orange));
  color: white;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  font-weight: 600;
  text-align: center;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-decoration: none;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(234, 88, 12, 0.3);
  }
`;

const QuickCallButton = styled.a`
  background: var(--primary-green);
  color: white;
  padding: 0.75rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    background: var(--dark-green);
  }
`;

const ViewAllButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, var(--primary-blue), var(--dark-blue));
  color: white;
  padding: 1rem 2rem;
  border-radius: 25px;
  font-weight: 600;
  transition: all 0.3s ease;
  margin: 0 auto;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(37, 99, 235, 0.3);
  }
`;

const FeaturedProducts = () => {
  // Get featured products (first product from each brand)
  const featuredProducts = brandsData.map(brand => ({
    ...brand.products[0],
    brandName: brand.name,
    brandColor: brand.color
  })).slice(0, 6);

  return (
    <FeaturedContainer>
      <FeaturedContent>
        <SectionHeader>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Featured Products
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Discover our most popular wholesale products with competitive pricing 
            and reliable bulk supply options.
          </motion.p>
        </SectionHeader>
        
        <ProductsGrid>
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <ProductImage brandColor={product.brandColor}>
                {(product.brandName === 'Bisleri' || product.brandName === 'Bailey' || product.brandName === 'Naga' || product.brandName === 'LG' || product.brandName === 'Sugandha Swarna') ? (
                  <img 
                    src={product.image} 
                    alt={product.name}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                ) : null}
                <span style={{ display: (product.brandName === 'Bisleri' || product.brandName === 'Bailey' || product.brandName === 'Naga' || product.brandName === 'LG' || product.brandName === 'Sugandha Swarna') ? 'none' : 'block' }}>
                  {getProductEmoji(product.category)}
                </span>
              </ProductImage>
              
              <ProductInfo>
                <ProductBrand brandColor={product.brandColor}>
                  {product.brandName}
                </ProductBrand>
                
                <ProductName>{product.name}</ProductName>
                
                <ProductDetails>
                  <DetailItem>
                    <span className="label">Pack Size:</span>
                    <span className="value">{product.packSize}</span>
                  </DetailItem>
                  <DetailItem>
                    <span className="label">Variant:</span>
                    <span className="value">{product.variant}</span>
                  </DetailItem>
                </ProductDetails>
                
                <PriceInfo>
                  <div className="price">{product.wholesalePrice}</div>
                  <div className="min-order">Min. Order: {product.minOrder}</div>
                </PriceInfo>
                
                <ProductActions>
                  <EnquireButton href="https://wa.me/919840199524" target="_blank" rel="noopener noreferrer">
                    <FiShoppingCart /> Enquire Now
                  </EnquireButton>
                  <QuickCallButton href="tel:9841019524">
                    <FiPhone />
                  </QuickCallButton>
                </ProductActions>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsGrid>
        
        <div style={{ textAlign: 'center' }}>
          <ViewAllButton to="/products">
            View All Products <FiShoppingCart />
          </ViewAllButton>
        </div>
      </FeaturedContent>
    </FeaturedContainer>
  );
};

// Helper function to get emoji for product category
const getProductEmoji = (category) => {
  const emojiMap = {
    'Packaged Drinking Water': '💧',
    'Grocery & Food Products': '🌾',
    'Spices & Masala': '🌶️',
    'Incense Sticks': '🕯️'
  };
  return emojiMap[category] || '📦';
};

export default FeaturedProducts;