import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We\'ll get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-4 fw-bold">Get In Touch</h2>
          <p className="lead text-muted">We'd love to hear from you</p>
        </div>

        <div className="row">
          <div className="col-lg-6" data-aos="fade-right">
            <div className="card shadow">
              <div className="card-body p-4">
                <h4 className="card-title mb-4">Send us a message</h4>
                <form onSubmit={handleSubmit} action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="name" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea 
                      className="form-control" 
                      id="message" 
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">
                    <i className="bi bi-send me-2"></i>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-6" data-aos="fade-left">
            <div className="card shadow">
              <div className="card-body p-4">
                <h4 className="card-title mb-4">Visit Us</h4>
                
                <div className="mb-4">
                  <h6><i className="bi bi-geo-alt text-primary me-2"></i>Address</h6>
                  <p className="mb-0">123 Coffee Street<br />Brewville, CA 90210</p>
                </div>

                <div className="mb-4">
                  <h6><i className="bi bi-telephone text-primary me-2"></i>Phone</h6>
                  <p className="mb-0">(555) 123-CAFE</p>
                </div>

                <div className="mb-4">
                  <h6><i className="bi bi-envelope text-primary me-2"></i>Email</h6>
                  <p className="mb-0">hello@coffeehaven.com</p>
                </div>

                <div className="mb-4">
                  <h6><i className="bi bi-clock text-primary me-2"></i>Hours</h6>
                  <p className="mb-0">
                    Monday - Friday: 6:00 AM - 8:00 PM<br />
                    Saturday - Sunday: 7:00 AM - 9:00 PM
                  </p>
                </div>

                <div className="ratio ratio-16x9">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215676916965!2d-73.98784368459377!3d40.758895279326225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1635789468345!5m2!1sen!2sus" 
                    width="600" 
                    height="450" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy"
                    title="Coffee Haven Location"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
