
const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Regular Customer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      text: "The best coffee in town! The atmosphere is cozy and the staff always remembers my order. I come here every morning before work.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Coffee Enthusiast",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      text: "As a coffee snob, I can confidently say this place serves exceptional brews. Their cold brew is perfectly balanced and smooth.",
      rating: 5
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Freelancer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      text: "Perfect spot for remote work! Great WiFi, comfortable seating, and the pastries are to die for. The loyalty program is a nice bonus too.",
      rating: 5
    },
    {
      id: 4,
      name: "David Kim",
      role: "Local Business Owner",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      text: "I've been coming here for 3 years now. The consistency in quality is impressive, and the baristas are true artists with latte art!",
      rating: 5
    },
    {
      id: 5,
      name: "Lisa Thompson",
      role: "Student",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      text: "My study sanctuary! The quiet corners are perfect for cramming sessions, and their seasonal drinks are always exciting to try.",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-5">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-4 fw-bold">What Our Customers Say</h2>
          <p className="lead text-muted">Real experiences from real coffee lovers</p>
        </div>

        <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel" data-aos="fade-up">
          <div className="carousel-inner">
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <div className="card shadow">
                      <div className="card-body text-center p-5">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="rounded-circle mb-3"
                          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        />
                        <div className="mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <i key={i} className="bi bi-star-fill text-warning"></i>
                          ))}
                        </div>
                        <p className="lead mb-3">"{testimonial.text}"</p>
                        <h5 className="mb-1">{testimonial.name}</h5>
                        <p className="text-muted mb-0">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon bg-primary rounded-circle" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon bg-primary rounded-circle" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>

        <div className="text-center mt-4">
          <div className="carousel-indicators">
            {testimonials.map((_, index) => (
              <button 
                key={index}
                type="button" 
                data-bs-target="#testimonialCarousel" 
                data-bs-slide-to={index} 
                className={index === 0 ? 'active' : ''}
                aria-label={`Slide ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
