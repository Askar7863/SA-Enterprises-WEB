import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiPlus, FiMinus, FiTrash2, FiSend, FiCheck } from 'react-icons/fi';
import { brandsData } from '../data/productsData';

const InquiryContainer = styled.div`
  padding: 2rem 0;
  min-height: 100vh;
`;

const InquiryContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-orange), var(--primary-blue));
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

const InquiryForm = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FormSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--shadow);
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: var(--text-dark);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  
  label {
    font-weight: 500;
    margin-bottom: 0.5rem;
    color: var(--text-dark);
  }
  
  input, select, textarea {
    padding: 0.75rem;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: var(--primary-blue);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
  }
  
  textarea {
    resize: vertical;
    min-height: 80px;
  }
`;

const ProductSelector = styled.div`
  margin-bottom: 2rem;
`;

const BrandTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const BrandTab = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: 2px solid ${props => props.active ? props.color : '#e5e7eb'};
  background: ${props => props.active ? props.color : 'white'};
  color: ${props => props.active ? 'white' : 'var(--text-dark)'};
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${props => props.color};
    background: ${props => props.color};
    color: white;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`;

const ProductOption = styled.div`
  background: var(--bg-light);
  padding: 1rem;
  border-radius: 12px;
  border: 2px solid ${props => props.selected ? 'var(--primary-green)' : 'transparent'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--primary-blue);
    background: white;
  }
  
  .product-name {
    font-weight: 600;
    margin-bottom: 0.25rem;
    color: var(--text-dark);
  }
  
  .product-variant {
    font-size: 0.9rem;
    color: var(--text-light);
    margin-bottom: 0.5rem;
  }
  
  .product-price {
    font-size: 0.9rem;
    color: var(--primary-green);
    font-weight: 500;
  }
`;

const SelectedProducts = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--shadow);
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: var(--text-dark);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const SelectedItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: var(--bg-light);
  border-radius: 12px;
  margin-bottom: 1rem;
  
  .item-info {
    flex: 1;
    
    .name {
      font-weight: 600;
      margin-bottom: 0.25rem;
      color: var(--text-dark);
    }
    
    .variant {
      font-size: 0.9rem;
      color: var(--text-light);
      margin-bottom: 0.25rem;
    }
    
    .price {
      font-size: 0.9rem;
      color: var(--primary-green);
      font-weight: 500;
    }
  }
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 1rem;
  
  button {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: none;
    background: var(--primary-blue);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      background: var(--dark-blue);
    }
    
    &:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
  }
  
  input {
    width: 60px;
    text-align: center;
    padding: 0.25rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
`;

const RemoveButton = styled.button`
  background: var(--primary-orange);
  color: white;
  border: none;
  padding: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--dark-orange);
  }
`;

const OrderSummary = styled.div`
  background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
  color: white;
  padding: 1.5rem;
  border-radius: 15px;
  margin-bottom: 2rem;
  
  h3 {
    margin-bottom: 1rem;
    color: white;
  }
  
  .summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    
    &.total {
      font-weight: 700;
      font-size: 1.1rem;
      border-top: 1px solid rgba(255, 255, 255, 0.3);
      padding-top: 0.5rem;
      margin-top: 1rem;
    }
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, var(--primary-orange), var(--dark-orange));
  color: white;
  padding: 1rem 2rem;
  border-radius: 15px;
  border: none;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(234, 88, 12, 0.3);
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const SuccessMessage = styled(motion.div)`
  background: linear-gradient(135deg, var(--primary-green), var(--dark-green));
  color: white;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  margin-top: 2rem;
  
  .success-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }
  
  h3 {
    color: white;
    margin-bottom: 1rem;
  }
  
  p {
    margin: 0;
    opacity: 0.9;
  }
`;

const Inquiry = () => {
  const [selectedBrand, setSelectedBrand] = useState(brandsData[0].id);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    business: '',
    phone: '',
    email: '',
    address: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleProductSelect = (product, brandName, brandColor) => {
    const productWithBrand = {
      ...product,
      brandName,
      brandColor,
      quantity: 1,
      id: `${product.id}_${Date.now()}`
    };
    
    setSelectedProducts([...selectedProducts, productWithBrand]);
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setSelectedProducts(
      selectedProducts.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeProduct = (id) => {
    setSelectedProducts(selectedProducts.filter(item => item.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', { customerInfo, selectedProducts });
    setIsSubmitted(true);
  };

  const getTotalItems = () => {
    return selectedProducts.reduce((total, item) => total + item.quantity, 0);
  };

  const currentBrand = brandsData.find(brand => brand.id === selectedBrand);

  if (isSubmitted) {
    return (
      <InquiryContainer>
        <InquiryContent>
          <SuccessMessage
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="success-icon">
              <FiCheck />
            </div>
            <h3>Inquiry Submitted Successfully!</h3>
            <p>
              Thank you for your interest in our products. We have received your inquiry 
              and will get back to you within 24 hours with a detailed quote.
            </p>
            <p style={{ marginTop: '1rem' }}>
              For urgent inquiries, please call us at <strong>9841019524</strong>
            </p>
          </SuccessMessage>
        </InquiryContent>
      </InquiryContainer>
    );
  }

  return (
    <InquiryContainer>
      <InquiryContent>
        <PageHeader>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Request a Quote
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Select products and quantities for your wholesale order. 
            We'll provide you with a competitive quote tailored to your needs.
          </motion.p>
        </PageHeader>

        <InquiryForm onSubmit={handleSubmit}>
          <div>
            <FormSection>
              <h2>
                <FiShoppingCart /> Select Products
              </h2>
              
              <ProductSelector>
                <BrandTabs>
                  {brandsData.map(brand => (
                    <BrandTab
                      key={brand.id}
                      type="button"
                      active={selectedBrand === brand.id}
                      color={brand.color}
                      onClick={() => setSelectedBrand(brand.id)}
                    >
                      {brand.name}
                    </BrandTab>
                  ))}
                </BrandTabs>
                
                <ProductGrid>
                  {currentBrand?.products.map(product => (
                    <ProductOption
                      key={product.id}
                      onClick={() => handleProductSelect(product, currentBrand.name, currentBrand.color)}
                      selected={selectedProducts.some(item => item.id.startsWith(product.id))}
                    >
                      <div className="product-name">{product.name}</div>
                      <div className="product-variant">{product.variant}</div>
                      <div className="product-price">{product.wholesalePrice}</div>
                    </ProductOption>
                  ))}
                </ProductGrid>
              </ProductSelector>
            </FormSection>

            <FormSection>
              <h2>Customer Information</h2>
              <FormGrid>
                <FormGroup>
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  />
                </FormGroup>
                <FormGroup>
                  <label>Business Name</label>
                  <input
                    type="text"
                    value={customerInfo.business}
                    onChange={(e) => setCustomerInfo({...customerInfo, business: e.target.value})}
                  />
                </FormGroup>
                <FormGroup>
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  />
                </FormGroup>
                <FormGroup>
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                  />
                </FormGroup>
              </FormGrid>
              <FormGroup>
                <label>Delivery Address</label>
                <textarea
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  placeholder="Enter your delivery address"
                />
              </FormGroup>
              <FormGroup>
                <label>Additional Message</label>
                <textarea
                  value={customerInfo.message}
                  onChange={(e) => setCustomerInfo({...customerInfo, message: e.target.value})}
                  placeholder="Any specific requirements or questions?"
                />
              </FormGroup>
            </FormSection>
          </div>

          <div>
            <SelectedProducts>
              <h2>
                <FiShoppingCart /> Selected Products ({getTotalItems()} items)
              </h2>
              
              {selectedProducts.length === 0 ? (
                <p style={{ color: 'var(--text-light)', textAlign: 'center', padding: '2rem' }}>
                  No products selected yet. Choose products from the left panel.
                </p>
              ) : (
                <>
                  {selectedProducts.map(item => (
                    <SelectedItem key={item.id}>
                      <div className="item-info">
                        <div className="name">{item.name}</div>
                        <div className="variant">{item.variant} - {item.brandName}</div>
                        <div className="price">{item.wholesalePrice} per unit</div>
                      </div>
                      
                      <QuantityControls>
                        <button 
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <FiMinus />
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                        />
                        <button 
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <FiPlus />
                        </button>
                      </QuantityControls>
                      
                      <RemoveButton
                        type="button"
                        onClick={() => removeProduct(item.id)}
                      >
                        <FiTrash2 />
                      </RemoveButton>
                    </SelectedItem>
                  ))}
                  
                  <OrderSummary>
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                      <span>Total Items:</span>
                      <span>{getTotalItems()}</span>
                    </div>
                    <div className="summary-row">
                      <span>Product Types:</span>
                      <span>{selectedProducts.length}</span>
                    </div>
                    <div className="summary-row total">
                      <span>Status:</span>
                      <span>Quote Request</span>
                    </div>
                  </OrderSummary>
                </>
              )}
            </SelectedProducts>

            <SubmitButton
              type="submit"
              disabled={selectedProducts.length === 0 || !customerInfo.name || !customerInfo.phone}
            >
              <FiSend /> Submit Inquiry
            </SubmitButton>
          </div>
        </InquiryForm>
      </InquiryContent>
    </InquiryContainer>
  );
};

export default Inquiry;