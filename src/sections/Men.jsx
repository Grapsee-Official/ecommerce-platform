import React from 'react';
import { COLORS } from '../constants/theme';

const Men = () => {
  const menProducts = [
    {
      name: "Oxford Button-Down Shirt",
      price: 89,
      category: "Tops",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=80",
      description: "Classic button-down shirt in premium cotton"
    },
    {
      name: "Slim Fit Chinos",
      price: 79,
      category: "Bottoms",
      image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80",
      description: "Tailored chinos with modern slim fit"
    },
    {
      name: "Wool Peacoat",
      price: 349,
      category: "Outerwear",
      image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&q=80",
      description: "Classic wool peacoat with timeless style"
    },
    {
      name: "Leather Chelsea Boots",
      price: 279,
      category: "Footwear",
      image: "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?w=400&q=80",
      description: "Premium leather boots with sleek design"
    },
    {
      name: "Leather Wallet",
      price: 75,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80",
      description: "Genuine leather wallet with card slots"
    },
    {
      name: "Performance Hoodie",
      price: 79,
      category: "Activewear",
      image: "https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=400&q=80",
      description: "Technical hoodie for active lifestyles"
    }
  ];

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
        {/* Header */}
        <div style={{
          textAlign: "center",
          marginBottom: "60px",
        }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "3.5rem",
            color: COLORS.primary,
            marginBottom: "15px",
          }}>
            Men's Collection
          </h1>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "1.1rem",
            maxWidth: "600px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}>
            Sophisticated style meets modern functionality. Our men's collection offers 
            timeless pieces crafted with attention to detail and designed for the 
            contemporary gentleman.
          </p>
        </div>

        {/* Categories */}
        <div style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}>
          {["All", "Tops", "Bottoms", "Outerwear", "Footwear", "Accessories", "Activewear"].map((category, index) => (
            <button
              key={index}
              style={{
                padding: "10px 20px",
                background: "transparent",
                color: COLORS.text.secondary,
                border: `1px solid ${COLORS.border}`,
                borderRadius: "25px",
                cursor: "pointer",
                fontFamily: "'Outfit', sans-serif",
                fontSize: "0.9rem",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = COLORS.secondary;
                e.currentTarget.style.color = COLORS.primary;
                e.currentTarget.style.borderColor = COLORS.secondary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = COLORS.text.secondary;
                e.currentTarget.style.borderColor = COLORS.border;
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "30px",
          marginBottom: "60px",
        }}>
          {menProducts.map((product, index) => (
            <div key={index} style={{
              background: "#fff",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              position: "relative",
            }}>
              {/* Image */}
              <div style={{
                height: "300px",
                background: `url(${product.image}) center/cover no-repeat`,
                position: "relative",
              }}>
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
                  padding: "20px",
                  color: "#fff",
                }}>
                  <span style={{
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    opacity: 0.8,
                  }}>
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{
                padding: "25px",
              }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.3rem",
                  color: COLORS.primary,
                  marginBottom: "10px",
                }}>
                  {product.name}
                </h3>
                <p style={{
                  color: COLORS.text.secondary,
                  lineHeight: 1.5,
                  marginBottom: "20px",
                }}>
                  {product.description}
                </p>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}>
                  <span style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.5rem",
                    color: COLORS.primary,
                    fontWeight: 600,
                  }}>
                    ${product.price}
                  </span>
                  <button style={{
                    padding: "10px 20px",
                    background: COLORS.secondary,
                    color: COLORS.primary,
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = `0 8px 20px ${COLORS.secondary}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Style Guide */}
        <div style={{
          background: "#fff",
          borderRadius: "16px",
          padding: "60px",
          marginBottom: "60px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2.5rem",
            color: COLORS.primary,
            textAlign: "center",
            marginBottom: "40px",
          }}>
            Style Inspiration
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "40px",
          }}>
            <div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                color: COLORS.primary,
                marginBottom: "15px",
              }}>
                Business Casual
              </h3>
              <p style={{
                color: COLORS.text.secondary,
                lineHeight: 1.6,
                marginBottom: "20px",
              }}>
                Master the art of business casual with our versatile pieces. 
                Start with an Oxford button-down, add slim-fit chinos, and 
                finish with leather Chelsea boots for a look that's both 
                professional and relaxed.
              </p>
              <ul style={{
                color: COLORS.text.secondary,
                lineHeight: 1.8,
                paddingLeft: "20px",
              }}>
                <li>Oxford button-down for timeless appeal</li>
                <li>Slim-fit chinos for modern silhouette</li>
                <li>Leather Chelsea boots for sophistication</li>
                <li>Leather wallet for essential accessories</li>
              </ul>
            </div>
            <div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                color: COLORS.primary,
                marginBottom: "15px",
              }}>
                Weekend Ready
              </h3>
              <p style={{
                color: COLORS.text.secondary,
                lineHeight: 1.6,
                marginBottom: "20px",
              }}>
                For weekends and casual outings, our performance hoodie and 
                comfortable pieces offer style without sacrificing comfort. 
                Perfect for active lifestyles or relaxed downtime.
              </p>
              <ul style={{
                color: COLORS.text.secondary,
                lineHeight: 1.8,
                paddingLeft: "20px",
              }}>
                <li>Performance hoodie for active days</li>
                <li>Comfortable bottoms for relaxation</li>
                <li>Sturdy footwear for adventures</li>
                <li>Practical accessories for daily use</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div style={{
          background: "linear-gradient(135deg, #f0ebe3, #e8e3d8)",
          borderRadius: "16px",
          padding: "60px",
          textAlign: "center",
        }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2.5rem",
            color: COLORS.primary,
            marginBottom: "15px",
          }}>
            Stay Sharp
          </h2>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "1.1rem",
            marginBottom: "30px",
            maxWidth: "600px",
            margin: "0 auto",
          }}>
            Get the latest in men's style, new arrivals, and exclusive offers 
            delivered straight to your inbox.
          </p>
          <div style={{
            display: "flex",
            gap: "15px",
            justifyContent: "center",
            flexWrap: "wrap",
            maxWidth: "500px",
            margin: "0 auto",
          }}>
            <input
              type="email"
              placeholder="Your email address"
              style={{
                flex: 1,
                minWidth: "250px",
                padding: "15px 20px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                fontSize: "1rem",
                outline: "none",
              }}
            />
            <button style={{
              padding: "15px 30px",
              background: COLORS.secondary,
              color: COLORS.primary,
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              fontSize: "1rem",
              transition: "all 0.3s ease",
            }}>
              Subscribe
            </button>
          </div>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "0.8rem",
            marginTop: "15px",
            opacity: 0.7,
          }}>
            Join our community of style-conscious men.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Men;