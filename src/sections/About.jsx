import React from 'react';
import { COLORS } from '../constants/theme';

const About = () => {
  return (
    <section style={{
      padding: "80px 48px",
      background: COLORS.background,
      minHeight: "100vh",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {/* Hero Section */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
          marginBottom: "80px",
        }}>
          <div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "3.5rem",
              color: COLORS.primary,
              lineHeight: 1.1,
              marginBottom: "20px",
            }}>
              Crafted with
              <br />
              <span style={{ color: COLORS.secondary }}>Purpose</span>
            </h1>
            <p style={{
              color: COLORS.text.secondary,
              fontSize: "1.1rem",
              lineHeight: 1.8,
              maxWidth: "500px",
            }}>
              Since 2015, we've been dedicated to creating timeless pieces that blend 
              traditional craftsmanship with modern design. Every item in our collection 
              tells a story of quality, sustainability, and enduring style.
            </p>
          </div>
          <div style={{
            background: "linear-gradient(135deg, #f0ebe3, #e8e3d8)",
            borderRadius: "16px",
            height: "400px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: COLORS.secondary,
              color: COLORS.primary,
              padding: "8px 16px",
              borderRadius: "20px",
              fontSize: "0.8rem",
              fontWeight: 600,
            }}>
              EST. 2015
            </div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "4rem",
              color: COLORS.primary,
              opacity: 0.1,
              textAlign: "center",
            }}>
              MAISON · CO
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
          marginBottom: "80px",
        }}>
          {[
            {
              title: "Sustainability",
              description: "We believe in creating beautiful products that don't cost the earth. Our materials are carefully sourced to minimize environmental impact.",
              icon: "🌱"
            },
            {
              title: "Quality",
              description: "Every piece is crafted with attention to detail and built to last. We prioritize quality over quantity in everything we do.",
              icon: "✨"
            },
            {
              title: "Community",
              description: "We're committed to fair wages and safe working conditions for everyone involved in our production process.",
              icon: "🤝"
            }
          ].map((item, index) => (
            <div key={index} style={{
              background: "#fff",
              padding: "40px",
              borderRadius: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              textAlign: "center",
            }}>
              <div style={{
                fontSize: "3rem",
                marginBottom: "20px",
              }}>
                {item.icon}
              </div>
              <h3 style={{
                color: COLORS.primary,
                fontSize: "1.5rem",
                marginBottom: "15px",
                fontFamily: "'Playfair Display', serif",
              }}>
                {item.title}
              </h3>
              <p style={{
                color: COLORS.text.secondary,
                lineHeight: 1.6,
              }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div style={{
          background: "#fff",
          borderRadius: "16px",
          padding: "60px",
          marginBottom: "80px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2.5rem",
            color: COLORS.primary,
            textAlign: "center",
            marginBottom: "40px",
          }}>
            Our Team
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "30px",
          }}>
            {[
              { name: "Sarah Chen", role: "Creative Director", image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&q=80" },
              { name: "Marcus Rodriguez", role: "Head Designer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
              { name: "Elena Petrov", role: "Sustainability Manager", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
              { name: "James Wilson", role: "Production Lead", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" }
            ].map((member, index) => (
              <div key={index} style={{
                textAlign: "center",
              }}>
                <div style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background: `url(${member.image}) center/cover no-repeat`,
                  margin: "0 auto 15px",
                  border: `3px solid ${COLORS.secondary}`,
                }} />
                <h4 style={{
                  color: COLORS.primary,
                  fontSize: "1.1rem",
                  marginBottom: "5px",
                  fontFamily: "'Playfair Display', serif",
                }}>
                  {member.name}
                </h4>
                <p style={{
                  color: COLORS.text.secondary,
                  fontSize: "0.9rem",
                }}>
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div style={{
          background: COLORS.primary,
          color: "#fff",
          borderRadius: "16px",
          padding: "60px",
          marginBottom: "80px",
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2.5rem",
            textAlign: "center",
            marginBottom: "40px",
          }}>
            Our Journey
          </h2>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
          }}>
            {[
              { year: "2015", event: "Founded in Paris", description: "Started with a vision for sustainable luxury" },
              { year: "2017", event: "First Collection", description: "Launched our debut line of timeless pieces" },
              { year: "2019", event: "Global Expansion", description: "Opened stores in major cities worldwide" },
              { year: "2021", event: "Carbon Neutral", description: "Achieved carbon neutrality across all operations" },
              { year: "2024", event: "Future Forward", description: "Continuing our commitment to innovation and sustainability" }
            ].map((milestone, index) => (
              <div key={index} style={{
                textAlign: "center",
                position: "relative",
                zIndex: 2,
              }}>
                <div style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: COLORS.secondary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 15px",
                  color: COLORS.primary,
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                }}>
                  {milestone.year}
                </div>
                <h4 style={{
                  fontSize: "1.2rem",
                  marginBottom: "8px",
                  fontFamily: "'Playfair Display', serif",
                }}>
                  {milestone.event}
                </h4>
                <p style={{
                  fontSize: "0.9rem",
                  opacity: 0.8,
                  maxWidth: "150px",
                  margin: "0 auto",
                }}>
                  {milestone.description}
                </p>
              </div>
            ))}
            <div style={{
              position: "absolute",
              top: "30px",
              left: "0",
              right: "0",
              height: "2px",
              background: COLORS.secondary,
              zIndex: 1,
            }} />
          </div>
        </div>

        {/* Call to Action */}
        <div style={{
          textAlign: "center",
          padding: "60px 20px",
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2.5rem",
            color: COLORS.primary,
            marginBottom: "20px",
          }}>
            Join Our Story
          </h2>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "1.1rem",
            lineHeight: 1.8,
            maxWidth: "600px",
            margin: "0 auto 40px",
          }}>
            We're always looking for passionate individuals to join our team and 
            customers who share our values. Let's create something beautiful together.
          </p>
          <div style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}>
            <button style={{
              padding: "16px 36px",
              background: COLORS.secondary,
              color: COLORS.primary,
              border: "none",
              borderRadius: "50px",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "0.06em",
              transition: "all 0.3s ease",
            }}>
              Contact Us
            </button>
            <button style={{
              padding: "16px 36px",
              background: "transparent",
              color: COLORS.primary,
              border: `2px solid ${COLORS.secondary}`,
              borderRadius: "50px",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "0.06em",
              transition: "all 0.3s ease",
            }}>
              Careers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;