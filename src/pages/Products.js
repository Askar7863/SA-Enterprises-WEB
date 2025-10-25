import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiPhone, FiSearch } from 'react-icons/fi';
import { brandsData } from '../data/productsData';

const ProductsContainer = styled.div`
  padding: 2rem 0;
  min-height: 100vh;
  
  @media (max-width: 768px) {
    padding: 1.5rem 0;
  }
  
  @media (max-width: 480px) {
    padding: 1rem 0;
  }
`;

const ProductsContent = styled.div`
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

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    font-size: 1.2rem;
    color: var(--text-light);
    max-width: 600px;
    margin: 0 auto;
  }
`;

const FilterSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 3rem;
  padding: 1.5rem;
  background: white;
  border-radius: 20px;
  box-shadow: var(--shadow);
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 2rem;
    padding: 1.25rem;
  }
  
  @media (max-width: 480px) {
    gap: 1rem;
    margin-bottom: 1.5rem;
    padding: 1rem;
  }
`;

const SearchBox = styled.div`
  flex: 1;
  position: relative;
  min-width: 250px;
  
  @media (max-width: 768px) {
    width: 100%;
    min-width: auto;
  }
  
  input {
    width: 100%;
    padding: 0.75rem 1rem 0.75rem 3rem;
    border: 2px solid #e5e7eb;
    border-radius: 12px;
    font-size: 1rem;
    transition: all 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: var(--primary-blue);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
  }
  
  svg {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-light);
  }
`;

const BrandFilters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  
  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
  
  @media (max-width: 480px) {
    gap: 0.375rem;
  }
`;

const BrandFilter = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: 2px solid ${props => props.active ? props.color : '#e5e7eb'};
  background: ${props => props.active ? props.color : 'white'};
  color: ${props => props.active ? 'white' : 'var(--text-dark)'};
  font-weight: 500;
  transition: all 0.3s ease;
  font-size: 0.875rem;
  
  @media (max-width: 480px) {
    padding: 0.375rem 0.75rem;
    font-size: 0.8rem;
  }
  
  &:hover {
    border-color: ${props => props.color};
    background: ${props => props.color};
    color: white;
  }
`;

const BrandSection = styled(motion.div)`
  margin-bottom: 4rem;
`;

const BrandHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 20px;
  box-shadow: var(--shadow);
`;

const BrandLogo = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 15px;
  background: ${props => props.color};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
`;

const BrandInfo = styled.div`
  flex: 1;
  
  h2 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    color: var(--text-dark);
  }
  
  p {
    color: var(--text-light);
    margin: 0;
  }
`;

const ProductCount = styled.div`
  background: var(--bg-light);
  padding: 0.75rem 1.5rem;
  border-radius: 20px;
  font-weight: 600;
  color: var(--text-dark);
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
  }
`;

const ProductImage = styled.div`
  height: 220px;
  background: linear-gradient(135deg, ${props => props.brandColor}20, ${props => props.brandColor}10);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  position: relative;
  
  .badge {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: ${props => props.brandColor};
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
    z-index: 2;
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

const ProductName = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
`;

const ProductDetails = styled.div`
  margin-bottom: 1.5rem;
`;

const DetailRow = styled.div`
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

const PriceSection = styled.div`
  background: var(--bg-light);
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  
  .price {
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--primary-green);
    margin-bottom: 0.25rem;
  }
  
  .min-order {
    font-size: 0.85rem;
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

const CallButton = styled.a`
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

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');

  // Filter products based on search and brand selection
  const filteredBrands = brandsData.filter(brand => {
    if (selectedBrand !== 'all' && brand.id !== selectedBrand) return false;
    
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        brand.name.toLowerCase().includes(searchLower) ||
        brand.products.some(product => 
          product.name.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower) ||
          product.variant.toLowerCase().includes(searchLower)
        )
      );
    }
    
    return true;
  });

  const getProductEmoji = (category) => {
    const emojiMap = {
      'Packaged Drinking Water': '💧',
      'Grocery & Food Products': '🌾',
      'Spices & Masala': '🌶️',
      'Incense Sticks': '🕯️'
    };
    return emojiMap[category] || '📦';
  };

  return (
    <ProductsContainer>
      <ProductsContent>
        <PageHeader>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Discover our complete range of wholesale products from trusted brands. 
            Genuine quality, competitive prices, reliable service.
          </motion.p>
        </PageHeader>

        <FilterSection>
          <SearchBox>
            <FiSearch />
            <input
              type="text"
              placeholder="Search products, brands, or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchBox>
          
          <BrandFilters>
            <BrandFilter
              active={selectedBrand === 'all'}
              color="var(--primary-blue)"
              onClick={() => setSelectedBrand('all')}
            >
              All Brands
            </BrandFilter>
            {brandsData.map(brand => (
              <BrandFilter
                key={brand.id}
                active={selectedBrand === brand.id}
                color={brand.color}
                onClick={() => setSelectedBrand(brand.id)}
              >
                {brand.name}
              </BrandFilter>
            ))}
          </BrandFilters>
        </FilterSection>

        <AnimatePresence>
          {filteredBrands.map((brand, brandIndex) => (
            <BrandSection
              key={brand.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6, delay: brandIndex * 0.1 }}
            >
              <BrandHeader>
                <BrandLogo color={brand.color}>
                  {brand.name.charAt(0)}
                </BrandLogo>
                <BrandInfo>
                  <h2>{brand.name}</h2>
                  <p>{brand.description}</p>
                </BrandInfo>
                <ProductCount>
                  {brand.products.length} Products
                </ProductCount>
              </BrandHeader>

              <ProductsGrid>
                {brand.products.map((product, productIndex) => (
                  <ProductCard
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: productIndex * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <ProductImage brandColor={brand.color}>
                      {(brand.name === 'Bisleri' || brand.name === 'Bailey' || brand.name === 'Naga' || brand.name === 'LG' || brand.name === 'Sugandha Swarna') ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'block';
                          }}
                        />
                      ) : null}
                      <span style={{ display: (brand.name === 'Bisleri' || brand.name === 'Bailey' || brand.name === 'Naga' || brand.name === 'LG' || brand.name === 'Sugandha Swarna') ? 'none' : 'block' }}>
                        {getProductEmoji(product.category)}
                      </span>
                      <div className="badge">{brand.name}</div>
                    </ProductImage>
                    
                    <ProductInfo>
                      <ProductName>{product.name}</ProductName>
                      
                      <ProductDetails>
                        <DetailRow>
                          <span className="label">Variant:</span>
                          <span className="value">{product.variant}</span>
                        </DetailRow>
                        <DetailRow>
                          <span className="label">Pack Size:</span>
                          <span className="value">{product.packSize}</span>
                        </DetailRow>
                        <DetailRow>
                          <span className="label">Category:</span>
                          <span className="value">{product.category}</span>
                        </DetailRow>
                      </ProductDetails>
                      
                      <PriceSection>
                        <div className="price">{product.wholesalePrice}</div>
                        <div className="min-order">Minimum Order: {product.minOrder}</div>
                      </PriceSection>
                      
                      <ProductActions>
                        <EnquireButton href="https://wa.me/919840199524" target="_blank" rel="noopener noreferrer">
                          <FiShoppingCart /> Enquire Now
                        </EnquireButton>
                        <CallButton href="tel:9841019524">
                          <FiPhone />
                        </CallButton>
                      </ProductActions>
                    </ProductInfo>
                  </ProductCard>
                ))}
              </ProductsGrid>
            </BrandSection>
          ))}
        </AnimatePresence>

        {filteredBrands.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              color: 'var(--text-light)'
            }}
          >
            <h3>No products found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </ProductsContent>
    </ProductsContainer>
  );
};

export default Products;