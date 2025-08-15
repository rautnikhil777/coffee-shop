import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from 'react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [galleryImages] = useState([
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Coffee beans",
      category: "Beans"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Latte art",
      category: "Drinks"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1572286258217-215b98b27b99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Coffee shop interior",
      category: "Interior"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Coffee preparation",
      category: "Process"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Coffee and pastries",
      category: "Food"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Coffee machine",
      category: "Equipment"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1498804103079-a6351b050096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Barista at work",
      category: "People"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Coffee cups",
      category: "Products"
    }
  ]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <section id="gallery" className="py-5" style={{ backgroundColor: '#f5f5f5' }}>
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-4 fw-bold" style={{ color: '#3e2723' }}>Photo Gallery</h2>
          <p className="lead" style={{ color: '#5d4037' }}>
            Moments captured at Coffee Haven
          </p>
        </div>

        <div className="row g-3">
          {galleryImages.map((image, index) => (
            <div key={image.id} className="col-lg-3 col-md-4 col-sm-6" data-aos="fade-up" data-aos-delay={index * 100}>
              <div 
                className="gallery-item position-relative overflow-hidden rounded shadow"
                style={{ cursor: 'pointer' }}
                onClick={() => openLightbox(image)}
              >
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="img-fluid w-100"
                  style={{ 
                    height: '250px', 
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                  style={{
                    backgroundColor: 'rgba(62, 39, 35, 0.7)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = 1}
                  onMouseLeave={(e) => e.target.style.opacity = 0}
                >
                  <i className="bi bi-zoom-in text-white fs-1"></i>
                </div>
              </div>
              <p className="text-center mt-2 mb-0" style={{ color: '#5d4037' }}>{image.category}</p>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div 
            className="modal fade show d-block" 
            tabIndex="-1" 
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }}
            onClick={closeLightbox}
          >
            <div className="modal-dialog modal-xl modal-dialog-centered">
              <div className="modal-content bg-transparent border-0">
                <div className="modal-body p-0 text-center">
                  <img 
                    src={selectedImage.src} 
                    alt={selectedImage.alt}
                    className="img-fluid rounded"
                    style={{ maxHeight: '80vh', maxWidth: '90vw' }}
                  />
                  <button 
                    type="button" 
                    className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
                    onClick={closeLightbox}
                  ></button>
                  <div className="position-absolute bottom-0 start-0 w-100 p-3" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
                    <h5 className="text-white mb-0">{selectedImage.alt}</h5>
                    <p className="text-white-50 mb-0">{selectedImage.category}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
