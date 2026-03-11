import React from 'react';
import { COLORS } from '../constants/theme';

const Women = () => {
  const womenProducts = [
    {
      name: "Silk Slip Dress",
      price: 134,
      category: "Dresses",
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80",
      description: "Elegant silk dress with a flattering silhouette"
    },
    {
      name: "Cashmere Sweater",
      price: 198,
      category: "Knitwear",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80",
      description: "Ultra-soft cashmere in classic crew neck style"
    },
    {
      name: "Linen Trousers",
      price: 95,
      category: "Bottoms",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4bbbf6?w=400&q=80",
      description: "Lightweight linen pants for summer comfort"
    },
    {
      name: "Silk Blouse",
      price: 89,
      category: "Tops",
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80",
      description: "Luxurious silk blouse with subtle sheen"
    },
    {
      name: "Tailored Blazer",
      price: 299,
      category: "Outerwear",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80",
      description: "Perfectly tailored blazer with modern fit"
    },
    {
      name: "Leather Tote Bag",
      price: 165,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
      description: "Premium leather tote with gold hardware accents"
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
            Women's Collection
          </h1>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "1.1rem",
            maxWidth: "600px",
            margin: "0 auto",
            lineHeight: 1.6,
          }}>
            Timeless pieces designed for the modern woman. From elegant evening wear to 
            sophisticated day-to-day essentials, our collection celebrates femininity 
            and individuality.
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
          {["All", "Dresses", "Tops", "Bottoms", "Outerwear", "Accessories"].map((category, index) => (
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
          {womenProducts.map((product, index) => (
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
                Office Elegance
              </h3>
              <p style={{
                color: COLORS.text.secondary,
                lineHeight: 1.6,
                marginBottom: "20px",
              }}>
                Create a polished look with our tailored blazers and silk blouses. 
                Pair with our linen trousers for a sophisticated office ensemble 
                that transitions seamlessly to after-work events.
              </p>
              <ul style={{
                color: COLORS.text.secondary,
                lineHeight: 1.8,
                paddingLeft: "20px",
              }}>
                <li>Tailored blazer with structured shoulders</li>
                <li>Silk blouse in neutral tones</li>
                <li>Linen trousers for comfort</li>
                <li>Leather tote for practicality</li>
              </ul>
            </div>
            <div>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                color: COLORS.primary,
                marginBottom: "15px",
              }}>
                Evening Glamour
              </h3>
              <p style={{
                color: COLORS.text.secondary,
                lineHeight: 1.6,
                marginBottom: "20px",
              }}>
                Make a statement with our silk slip dresses and cashmere sweaters. 
                These pieces offer timeless elegance perfect for dinner dates, 
                special occasions, or simply feeling fabulous.
              </p>
              <ul style={{
                color: COLORS.text.secondary,
                lineHeight: 1.8,
                paddingLeft: "20px",
              }}>
                <li>Silk slip dress for effortless elegance</li>
                <li>Cashmere sweater for cozy luxury</li>
                <li>Statement accessories to elevate</li>
                <li>Heels to complete the look</li>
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
            Join Our Community
          </h2>
          <p style={{
            color: COLORS.text.secondary,
            fontSize: "1.1rem",
            marginBottom: "30px",
            maxWidth: "600px",
            margin: "0 auto",
          }}>
            Subscribe for exclusive access to new arrivals, styling tips, and special offers 
            tailored just for our women's collection.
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
            Join thousands of stylish women in our community.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Women;