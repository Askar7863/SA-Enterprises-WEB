import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiTruck, FiShield } from 'react-icons/fi';

const AboutContainer = styled.div`
  padding: 2rem 0;
  min-height: 100vh;
`;

const AboutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  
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

const CompanySection = styled.section`
  margin-bottom: 4rem;
`;

const CompanyInfo = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const CompanyText = styled.div`
  h2 {
    font-size: 2.2rem;
    margin-bottom: 1.5rem;
    color: var(--text-dark);
  }
  
  p {
    font-size: 1.1rem;
    line-height: 1.7;
    color: var(--text-light);
    margin-bottom: 1.5rem;
  }
`;

const CompanyHighlight = styled.div`
  background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
  color: white;
  padding: 2rem;
  border-radius: 20px;
  
  h3 {
    color: white;
    margin-bottom: 1rem;
    font-size: 1.5rem;
  }
  
  .detail {
    margin-bottom: 0.75rem;
    font-size: 1rem;
    
    .label {
      font-weight: 600;
      margin-right: 0.5rem;
    }
  }
`;

const ValuesSection = styled.section`
  background: var(--bg-light);
  padding: 4rem 2rem;
  border-radius: 30px;
  margin-bottom: 4rem;
`;

const ValuesHeader = styled.div`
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
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const ValueCard = styled(motion.div)`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
  }
`;

const ValueIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  background: linear-gradient(135deg, ${props => props.color}, ${props => props.color}80);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
`;

const ValueTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
`;

const ValueDescription = styled.p`
  color: var(--text-light);
  line-height: 1.6;
  margin: 0;
`;

const TimelineSection = styled.section`
  margin-bottom: 4rem;
`;

const TimelineHeader = styled.div`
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
`;

const Timeline = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  
  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
    transform: translateX(-50%);
    
    @media (max-width: 768px) {
      left: 20px;
    }
  }
`;

const TimelineItem = styled(motion.div)`
  position: relative;
  margin-bottom: 3rem;
  display: flex;
  align-items: center;
  
  @media (max-width: 768px) {
    margin-left: 3rem;
  }
  
  &:nth-child(even) {
    flex-direction: row-reverse;
    
    @media (max-width: 768px) {
      flex-direction: row;
    }
  }
`;

const TimelineContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: var(--shadow);
  width: 45%;
  position: relative;
  
  @media (max-width: 768px) {
    width: calc(100% - 3rem);
  }
  
  h3 {
    color: var(--primary-blue);
    margin-bottom: 0.5rem;
    font-size: 1.2rem;
  }
  
  .year {
    color: var(--primary-orange);
    font-weight: 700;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: var(--text-light);
    line-height: 1.6;
    margin: 0;
  }
`;

const TimelineDot = styled.div`
  position: absolute;
  left: 50%;
  width: 20px;
  height: 20px;
  background: var(--primary-orange);
  border-radius: 50%;
  transform: translateX(-50%);
  z-index: 2;
  
  @media (max-width: 768px) {
    left: 20px;
  }
`;

const About = () => {
  const values = [
    {
      icon: <FiShield />,
      title: "Authenticity",
      description: "We deal only in genuine products from authorized brands, ensuring quality and trust.",
      color: "var(--primary-blue)"
    },
    {
      icon: <FiUsers />,
      title: "Customer First",
      description: "Our customers' success is our priority. We provide personalized service and support.",
      color: "var(--primary-green)"
    },
    {
      icon: <FiTruck />,
      title: "Reliable Service",
      description: "Fast delivery, consistent supply, and dependable service you can count on.",
      color: "var(--primary-orange)"
    },
    {
      icon: <FiAward />,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from product quality to customer service.",
      color: "#9333ea"
    }
  ];

  const timeline = [
    {
      year: "2014",
      title: "Company Establishment",
      description: "S.A. ENTERPRISES was founded with a vision to become Chennai's most trusted wholesale dealer."
    },
    {
      year: "2016",
      title: "First Brand Partnership",
      description: "Became authorized dealer for Bisleri, marking our entry into the packaged drinking water segment."
    },
    {
      year: "2018",
      title: "Expansion Phase",
      description: "Added multiple brands including Naga, LG, and Bailey to our portfolio, diversifying our product range."
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Modernized operations with digital systems for better customer service and order management."
    },
    {
      year: "2024",
      title: "Today",
      description: "Serving 500+ satisfied customers across Chennai with 5+ trusted brands and growing strong."
    }
  ];

  return (
    <AboutContainer>
      <AboutContent>
        <PageHeader>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About S.A. ENTERPRISES
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Your trusted wholesale partner for quality FMCG products since 2014
          </motion.p>
        </PageHeader>

        <CompanySection>
          <CompanyInfo>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <CompanyText>
                <h2>Who We Are</h2>
                <p>
                  S.A. ENTERPRISES is Chennai's leading authorized wholesale dealer for premium 
                  FMCG brands. Established in 2014, we have been serving retailers and businesses 
                  across the city with genuine products, competitive prices, and exceptional service.
                </p>
                <p>
                  Under the leadership of our proprietor, <strong>I. Sahul Ameed</strong>, we have 
                  built strong partnerships with trusted brands and maintained long-lasting 
                  relationships with our customers through reliability and integrity.
                </p>
                <p>
                  Located in the heart of Anna Nagar, Chennai, we are strategically positioned 
                  to serve customers across the city with fast and efficient delivery services.
                </p>
              </CompanyText>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <CompanyHighlight>
                <h3>Company Details</h3>
                <div className="detail">
                  <span className="label">Proprietor:</span>
                  I. Sahul Ameed
                </div>
                <div className="detail">
                  <span className="label">Established:</span>
                  2014
                </div>
                <div className="detail">
                  <span className="label">Location:</span>
                  Anna Nagar, Chennai
                </div>
                <div className="detail">
                  <span className="label">Business Hours:</span>
                  Mon-Sat: 9 AM – 6 PM, Sunday: Half Day
                </div>
                <div className="detail">
                  <span className="label">Specialization:</span>
                  Wholesale Distribution of FMCG Products
                </div>
                <div className="detail">
                  <span className="label">Service Area:</span>
                  Chennai and surrounding areas
                </div>
              </CompanyHighlight>
            </motion.div>
          </CompanyInfo>
        </CompanySection>

        <ValuesSection>
          <ValuesHeader>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Our Core Values
            </motion.h2>
          </ValuesHeader>
          
          <ValuesGrid>
            {values.map((value, index) => (
              <ValueCard
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <ValueIcon color={value.color}>
                  {value.icon}
                </ValueIcon>
                <ValueTitle>{value.title}</ValueTitle>
                <ValueDescription>{value.description}</ValueDescription>
              </ValueCard>
            ))}
          </ValuesGrid>
        </ValuesSection>

        <TimelineSection>
          <TimelineHeader>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Our Journey
            </motion.h2>
          </TimelineHeader>
          
          <Timeline>
            {timeline.map((item, index) => (
              <TimelineItem
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <TimelineContent>
                  <div className="year">{item.year}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </TimelineContent>
                <TimelineDot />
              </TimelineItem>
            ))}
          </Timeline>
        </TimelineSection>
      </AboutContent>
    </AboutContainer>
  );
};

export default About;