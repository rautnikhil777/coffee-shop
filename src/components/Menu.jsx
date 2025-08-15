import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from 'react';

const Menu = () => {
  const [menuItems] = useState([
    {
      id: 1,
      name: "Classic Espresso",
      description: "Rich and intense single shot of premium espresso beans",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1510707577719-ae7afe3e6c8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "Espresso"
    },
    {
      id: 2,
      name: "Cappuccino",
      description: "Perfect balance of espresso, steamed milk, and velvety foam",
      price: 4.25,
      image: "https://images.unsplash.com/photo-1534778101976-62847782c213?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "Milk Based"
    },
    {
      id: 3,
      name: "Caramel Macchiato",
      description: "Espresso with vanilla syrup, steamed milk, and caramel drizzle",
      price: 5.50,
      image: "https://images.unsplash.com/photo-1572286258217-215b98b27b99?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "Specialty"
    },
    {
      id: 4,
      name: "Cold Brew",
      description: "Smooth and refreshing cold brew coffee steeped for 24 hours",
      price: 4.75,
      image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "Cold"
    },
    {
      id: 5,
      name: "Mocha",
      description: "Rich espresso with chocolate syrup and steamed milk",
      price: 5.25,
      image: "https://images.unsplash.com/photo-1578636671444-1464f9a06245?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "Chocolate"
    },
    {
      id: 6,
      name: "Flat White",
      description: "Velvety microfoam over double shot of espresso",
      price: 4.50,
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      category: "Milk Based"
    }
  ]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  const handleAddToCart = (item) => {
    alert(`Added ${item.name} to cart!`);
  };

  return (
    <section id="menu" className="py-5" style={{ backgroundColor: '#fff8e1' }}>
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-4 fw-bold" style={{ color: '#3e2723' }}>Our Menu</h2>
          <p className="lead" style={{ color: '#5d4037' }}>
            Discover our carefully crafted coffee selections
          </p>
        </div>

        <div className="row">
          {menuItems.map((item) => (
            <div key={item.id} className="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay={item.id * 100}>
              <div className="card h-100 shadow-sm border-0" style={{ backgroundColor: '#fff3e0' }}>
                <img 
                  src={item.image} 
                  className="card-img-top" 
                  alt={item.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title mb-0" style={{ color: '#3e2723' }}>{item.name}</h5>
                    <span className="badge bg-secondary">{item.category}</span>
                  </div>
                  <p className="card-text flex-grow-1" style={{ color: '#5d4037' }}>{item.description}</p>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="h5 mb-0" style={{ color: '#ff6f00' }}>${item.price.toFixed(2)}</span>
                    <button 
                      className="btn btn-sm"
                      style={{ backgroundColor: '#3e2723', color: '#fff3e0' }}
                      onClick={() => handleAddToCart(item)}
                    >
                      <i className="bi bi-cart-plus me-1"></i>
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
