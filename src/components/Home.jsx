import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  return (
    <section id="home" className="min-vh-100 d-flex align-items-center position-relative overflow-hidden">
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundImage: 'linear-gradient(rgba(62, 39, 35, 0.7), rgba(62, 39, 35, 0.7)), url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      <div className="container position-relative z-1">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8" data-aos="fade-up">
            <h1 className="display-3 fw-bold mb-4" style={{ color: '#fff3e0' }}>
              Welcome to Coffee Haven
            </h1>
            <p className="lead mb-5" style={{ color: '#d7ccc8' }}>
              Discover the perfect blend of premium coffee beans, crafted with passion and served with love. 
              Every cup tells a story of excellence and warmth.
            </p>
            <a 
              href="#menu" 
              className="btn btn-lg px-5 py-3"
              style={{ 
                backgroundColor: '#ff6f00', 
                color: '#fff3e0',
                border: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#e65100';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#ff6f00';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <i className="bi bi-cup-hot me-2"></i>
              View Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
