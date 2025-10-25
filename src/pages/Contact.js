import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiUser, FiNavigation } from 'react-icons/fi';

const ContactContainer = styled.div`
  padding: 2rem 0;
  min-height: 100vh;
  
  @media (max-width: 768px) {
    padding: 1.5rem 0;
  }
  
  @media (max-width: 480px) {
    padding: 1rem 0;
  }
`;

const ContactContent = styled.div`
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
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    margin-bottom: 3rem;
  }
  
  @media (max-width: 480px) {
    margin-bottom: 2rem;
  }
  
  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-blue), var(--primary-green));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    
    @media (max-width: 768px) {
      font-size: 2rem;
      margin-bottom: 0.75rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1.75rem;
      margin-bottom: 0.5rem;
    }
  }
  
  p {
    font-size: 1.2rem;
    color: var(--text-light);
    max-width: 600px;
    margin: 0 auto;
    
    @media (max-width: 768px) {
      font-size: 1.1rem;
    }
    
    @media (max-width: 480px) {
      font-size: 1rem;
    }
  }
`;

const ContactSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    margin-bottom: 3rem;
  }
  
  @media (max-width: 480px) {
    gap: 2rem;
    margin-bottom: 2rem;
  }
`;

const ContactInfo = styled.div`
  h2 {
    font-size: 2.2rem;
    margin-bottom: 2rem;
    color: var(--text-dark);

    @media (max-width: 768px) {
      font-size: 2rem;
      margin-bottom: 1.5rem;
    }

    @media (max-width: 480px) {
      font-size: 1.8rem;
      margin-bottom: 1rem;
    }
  }
  
  p {
    font-size: 1.1rem;
    color: var(--text-light);
    line-height: 1.7;
    margin-bottom: 2rem;

    @media (max-width: 768px) {
      font-size: 1rem;
      margin-bottom: 1.5rem;
    }

    @media (max-width: 480px) {
      font-size: 0.95rem;
      margin-bottom: 1rem;
    }
  }
`;

const ContactItem = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 15px;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-lg);
  }

  @media (max-width: 768px) {
    padding: 1.25rem;
    margin-bottom: 1.5rem;
    gap: 0.8rem;
  }

  @media (max-width: 480px) {
    padding: 1rem;
    margin-bottom: 1rem;
    gap: 0.6rem;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;

const ContactIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, ${props => props.color}, ${props => props.color}80);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 45px;
    height: 45px;
    font-size: 1.1rem;
  }

  @media (max-width: 480px) {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
`;

const ContactDetails = styled.div`
  h3 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    color: var(--text-dark);

    @media (max-width: 768px) {
      font-size: 1.1rem;
    }

    @media (max-width: 480px) {
      font-size: 1rem;
    }
  }
  
  p {
    color: var(--text-light);
    margin: 0;
    line-height: 1.5;

    @media (max-width: 768px) {
      font-size: 0.95rem;
    }

    @media (max-width: 480px) {
      font-size: 0.9rem;
    }
  }
  
  a {
    color: var(--primary-blue);
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const MapSection = styled.div`
  h2 {
    font-size: 2.2rem;
    margin-bottom: 2rem;
    color: var(--text-dark);

    @media (max-width: 768px) {
      font-size: 2rem;
      margin-bottom: 1.5rem;
    }

    @media (max-width: 480px) {
      font-size: 1.8rem;
      margin-bottom: 1rem;
    }
  }
`;

const MapContainer = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: var(--shadow);
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--light-blue), var(--light-green));
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 100px;
    height: 100px;
    background: var(--primary-orange);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.1;
  }

  @media (max-width: 768px) {
    padding: 1.5rem;
    height: 300px;
    border-radius: 15px;
  }

  @media (max-width: 480px) {
    padding: 1rem;
    height: 250px;
    border-radius: 12px;
  }
`;

const MapPlaceholder = styled.div`
  text-align: center;
  color: var(--text-light);
  
  .icon {
    font-size: 3rem;
    color: var(--primary-blue);
    margin-bottom: 1rem;

    @media (max-width: 768px) {
      font-size: 2.5rem;
    }

    @media (max-width: 480px) {
      font-size: 2rem;
    }
  }
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--text-dark);

    @media (max-width: 768px) {
      font-size: 1.3rem;
    }

    @media (max-width: 480px) {
      font-size: 1.1rem;
    }
  }
  
  p {
    font-size: 1rem;
    margin: 0;

    @media (max-width: 768px) {
      font-size: 0.9rem;
    }

    @media (max-width: 480px) {
      font-size: 0.85rem;
    }
  }
`;

const BusinessHours = styled.section`
  background: var(--bg-light);
  padding: 3rem 2rem;
  border-radius: 30px;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    padding: 2.5rem 1.5rem;
    margin-bottom: 3rem;
    border-radius: 20px;
  }

  @media (max-width: 480px) {
    padding: 2rem 1rem;
    margin-bottom: 2rem;
    border-radius: 15px;
  }
`;

const HoursHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h2 {
    font-size: 2.2rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-orange), var(--primary-blue));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;

    @media (max-width: 768px) {
      font-size: 2rem;
    }

    @media (max-width: 480px) {
      font-size: 1.8rem;
    }
  }

  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
  }

  @media (max-width: 480px) {
    margin-bottom: 1rem;
  }
`;

const HoursGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 800px;
  margin: 0 auto;

  @media (max-width: 768px) {
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }

  @media (max-width: 480px) {
    gap: 1rem;
    grid-template-columns: 1fr;
  }
`;

const HoursCard = styled(motion.div)`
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
  
  .day {
    font-size: 1.3rem;
    font-weight: 600;
    color: var(--text-dark);
    margin-bottom: 0.5rem;

    @media (max-width: 768px) {
      font-size: 1.2rem;
    }

    @media (max-width: 480px) {
      font-size: 1.1rem;
    }
  }
  
  .time {
    font-size: 1.1rem;
    color: var(--primary-green);
    font-weight: 500;

    @media (max-width: 768px) {
      font-size: 1rem;
    }

    @media (max-width: 480px) {
      font-size: 0.95rem;
    }
  }
  
  &.special {
    background: linear-gradient(135deg, var(--primary-orange), var(--dark-orange));
    color: white;
    
    .day, .time {
      color: white;
    }
  }

  @media (max-width: 768px) {
    padding: 1.5rem;
    border-radius: 15px;
  }

  @media (max-width: 480px) {
    padding: 1.25rem;
    border-radius: 12px;
  }
`;

const QuickActions = styled.section`
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    margin-bottom: 3rem;
  }

  @media (max-width: 480px) {
    margin-bottom: 2rem;
  }
`;

const ActionsHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h2 {
    font-size: 2.2rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-green), var(--primary-orange));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;

    @media (max-width: 768px) {
      font-size: 2rem;
    }

    @media (max-width: 480px) {
      font-size: 1.8rem;
    }
  }

  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
  }

  @media (max-width: 480px) {
    margin-bottom: 1rem;
  }
`;

const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }

  @media (max-width: 480px) {
    gap: 1rem;
    grid-template-columns: 1fr 1fr;
  }
`;

const ActionCard = styled(motion.a)`
  display: block;
  background: white;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  text-decoration: none;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  border: 2px solid transparent;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
    border-color: ${props => props.color};
  }
  
  .icon {
    width: 60px;
    height: 60px;
    background: ${props => props.color};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
    margin: 0 auto 1rem;

    @media (max-width: 768px) {
      width: 50px;
      height: 50px;
      font-size: 1.3rem;
    }

    @media (max-width: 480px) {
      width: 45px;
      height: 45px;
      font-size: 1.2rem;
    }
  }
  
  h3 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    color: var(--text-dark);

    @media (max-width: 768px) {
      font-size: 1.1rem;
    }

    @media (max-width: 480px) {
      font-size: 1rem;
    }
  }
  
  p {
    color: var(--text-light);
    font-size: 0.9rem;
    margin: 0;

    @media (max-width: 768px) {
      font-size: 0.85rem;
    }

    @media (max-width: 480px) {
      font-size: 0.8rem;
    }
  }

  @media (max-width: 768px) {
    padding: 1.5rem;
    border-radius: 15px;
  }

  @media (max-width: 480px) {
    padding: 1.25rem;
    border-radius: 12px;
  }
`;

const Contact = () => {
  const contactInfo = [
    {
      icon: <FiPhone />,
      title: "Phone Numbers",
      details: "9841019524\n9841230786",
      color: "var(--primary-green)"
    },
    {
      icon: <FiMail />,
      title: "Customer Care",
      details: "salmasahul786@gmail.com",
      color: "var(--primary-blue)"
    },
    {
      icon: <FiMapPin />,
      title: "Address",
      details: "No. 257, 7th Main Road,\nShanthi Colony, AH-Block,\nAnna Nagar, Chennai – 600040",
      color: "var(--primary-orange)"
    },
    {
      icon: <FiUser />,
      title: "Proprietor",
      details: "I. Sahul Ameed",
      color: "#9333ea"
    }
  ];

  const businessHours = [
    { day: "Monday - Saturday", time: "9:00 AM - 6:00 PM", special: false },
    { day: "Sunday", time: "Half Day", special: true }
  ];

  const quickActions = [
    {
      icon: <FiPhone />,
      title: "Call Now",
      description: "Speak directly with our team",
      color: "var(--primary-green)",
      href: "tel:9841019524"
    },
    {
      icon: <FiMail />,
      title: "Customer Care",
      description: "Get support and assistance",
      color: "var(--primary-blue)",
      href: "mailto:salmasahul786@gmail.com"
    },
    {
      icon: <FiNavigation />,
      title: "Get Directions",
      description: "Navigate to our location",
      color: "var(--primary-orange)",
      href: "https://maps.google.com/?q=Anna+Nagar+Chennai"
    }
  ];

  return (
    <ContactContainer>
      <ContactContent>
        <PageHeader>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Get in touch with us for wholesale inquiries, product information, 
            or any assistance you need
          </motion.p>
        </PageHeader>

        <ContactSection>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <ContactInfo>
              <h2>Get In Touch</h2>
              <p>
                We're here to help you with all your wholesale needs. Reach out to us 
                through any of the following channels and our team will be happy to assist you.
              </p>
              
              {contactInfo.map((item, index) => (
                <ContactItem
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <ContactIcon color={item.color}>
                    {item.icon}
                  </ContactIcon>
                  <ContactDetails>
                    <h3>{item.title}</h3>
                    <p style={{ whiteSpace: 'pre-line' }}>
                      {item.title === "Phone Numbers" ? (
                        <>
                          <a href="tel:9841019524">9841019524</a><br />
                          <a href="tel:9841230786">9841230786</a>
                        </>
                      ) : item.title === "Customer Care" ? (
                        <a href="mailto:salmasahul786@gmail.com">{item.details}</a>
                      ) : (
                        item.details
                      )}
                    </p>
                  </ContactDetails>
                </ContactItem>
              ))}
            </ContactInfo>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <MapSection>
              <h2>Our Location</h2>
              <MapContainer>
                <MapPlaceholder>
                  <div className="icon">
                    <FiMapPin />
                  </div>
                  <h3>Visit Our Store</h3>
                  <p>
                    No. 257, 7th Main Road<br />
                    Shanthi Colony, AH-Block<br />
                    Anna Nagar, Chennai – 600040
                  </p>
                </MapPlaceholder>
              </MapContainer>
            </MapSection>
          </motion.div>
        </ContactSection>

        <BusinessHours>
          <HoursHeader>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Business Hours
            </motion.h2>
          </HoursHeader>
          
          <HoursGrid>
            {businessHours.map((hours, index) => (
              <HoursCard
                key={index}
                className={hours.special ? 'special' : ''}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="day">{hours.day}</div>
                <div className="time">{hours.time}</div>
              </HoursCard>
            ))}
          </HoursGrid>
        </BusinessHours>

        <QuickActions>
          <ActionsHeader>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Quick Actions
            </motion.h2>
          </ActionsHeader>
          
          <ActionsGrid>
            {quickActions.map((action, index) => (
              <ActionCard
                key={index}
                href={action.href}
                color={action.color}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="icon">{action.icon}</div>
                <h3>{action.title}</h3>
                <p>{action.description}</p>
              </ActionCard>
            ))}
          </ActionsGrid>
        </QuickActions>
      </ContactContent>
    </ContactContainer>
  );
};

export default Contact;