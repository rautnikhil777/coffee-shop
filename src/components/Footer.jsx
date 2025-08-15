import { useState } from 'react'

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (email) {
      const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]')
      if (!subscribers.includes(email)) {
        subscribers.push(email)
        localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers))
        alert('Thank you for subscribing to our newsletter!')
        setEmail('')
      } else {
        alert('You are already subscribed!')
      }
    }
  }

  return (
    <footer className="bg-dark text-light py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="mb-3">
              <i className="bi bi-cup-hot-fill me-2"></i>
              Coffee Haven
            </h5>
            <p className="text-muted">
              Your daily dose of happiness, one cup at a time. 
              Crafted with passion, served with love.
            </p>
            <div className="social-links">
              <a href="#" className="text-light me-3" aria-label="Facebook">
                <i className="bi bi-facebook fs-5"></i>
              </a>
              <a href="#" className="text-light me-3" aria-label="Instagram">
                <i className="bi bi-instagram fs-5"></i>
              </a>
              <a href="#" className="text-light me-3" aria-label="Twitter">
                <i className="bi bi-twitter fs-5"></i>
              </a>
              <a href="#" className="text-light" aria-label="TikTok">
                <i className="bi bi-tiktok fs-5"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-4 mb-4">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#home" className="text-muted text-decoration-none">Home</a>
              </li>
              <li className="mb-2">
                <a href="#menu" className="text-muted text-decoration-none">Menu</a>
              </li>
              <li className="mb-2">
                <a href="#customizer" className="text-muted text-decoration-none">Customizer</a>
              </li>
              <li className="mb-2">
                <a href="#gallery" className="text-muted text-decoration-none">Gallery</a>
              </li>
              <li className="mb-2">
                <a href="#contact" className="text-muted text-decoration-none">Contact</a>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 mb-4">
            <h5 className="mb-3">Newsletter</h5>
            <p className="text-muted">Stay updated with our latest offers and events</p>
            <form onSubmit={handleNewsletter}>
              <div className="input-group">
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button className="btn btn-primary" type="submit">
                  <i className="bi bi-send"></i>
                </button>
              </div>
            </form>
            <small className="text-muted mt-2 d-block">
              *We respect your privacy and never share your information
            </small>
          </div>
        </div>

        <hr className="my-4" />

        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0 text-muted">
              &copy; 2024 Coffee Haven. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="mb-0 text-muted">
              Made with <i className="bi bi-heart-fill text-danger"></i> and lots of coffee
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
