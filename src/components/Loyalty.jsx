import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from 'react';

const Loyalty = () => {
  const [loyaltyData, setLoyaltyData] = useState({
    stamps: 0,
    points: 0,
    freeCoffee: false
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });

    // Load loyalty data from localStorage
    const savedData = localStorage.getItem('loyaltyData');
    if (savedData) {
      setLoyaltyData(JSON.parse(savedData));
    } else {
      // Initialize with sample data
      const initialData = {
        stamps: 7,
        points: 350,
        freeCoffee: false
      };
      setLoyaltyData(initialData);
      localStorage.setItem('loyaltyData', JSON.stringify(initialData));
    }
  }, []);

  const handleRedeem = () => {
    if (loyaltyData.stamps >= 10 || loyaltyData.points >= 500) {
      const newData = {
        stamps: 0,
        points: 0,
        freeCoffee: true
      };
      setLoyaltyData(newData);
      localStorage.setItem('loyaltyData', JSON.stringify(newData));
      alert('Congratulations! You have earned a free coffee!');
    }
  };

  const getProgressPercentage = () => {
    return Math.min((loyaltyData.stamps / 10) * 100, 100);
  };

  return (
    <section id="loyalty" className="py-5" style={{ backgroundColor: '#fff8e1' }}>
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-4 fw-bold" style={{ color: '#3e2723' }}>Loyalty Rewards</h2>
          <p className="lead" style={{ color: '#5d4037' }}>
            Earn rewards with every cup you enjoy
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="row g-4">
              <div className="col-md-6" data-aos="fade-right">
                <div className="card h-100 shadow" style={{ backgroundColor: '#fff3e0' }}>
                  <div className="card-body text-center">
                    <i className="bi bi-stars display-4 mb-3" style={{ color: '#ff6f00' }}></i>
                    <h4 className="card-title" style={{ color: '#3e2723' }}>Stamp Card</h4>
                    <p className="display-6 fw-bold" style={{ color: '#ff6f00' }}>{loyaltyData.stamps}/10</p>
                    <p className="text-muted">Stamps collected</p>
                    
                    <div className="progress mb-3" style={{ height: '10px' }}>
                      <div 
                        className="progress-bar" 
                        style={{ 
                          width: `${getProgressPercentage()}%`, 
                          backgroundColor: '#ff6f00' 
                        }}
                      ></div>
                    </div>
                    
                    <div className="d-flex justify-content-center flex-wrap gap-1">
                      {[...Array(10)].map((_, index) => (
                        <div 
                          key={index}
                          className={`border rounded p-1 ${index < loyaltyData.stamps ? 'bg-warning' : 'bg-light'}`}
                          style={{ width: '30px', height: '30px' }}
                        >
                          {index < loyaltyData.stamps && <i className="bi bi-check text-dark"></i>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6" data-aos="fade-left">
                <div className="card h-100 shadow" style={{ backgroundColor: '#fff3e0' }}>
                  <div className="card-body text-center">
                    <i className="bi bi-coin display-4 mb-3" style={{ color: '#ff6f00' }}></i>
                    <h4 className="card-title" style={{ color: '#3e2723' }}>Points Balance</h4>
                    <p className="display-6 fw-bold" style={{ color: '#ff6f00' }}>{loyaltyData.points}</p>
                    <p className="text-muted">Points earned</p>
                    
                    <div className="mb-3">
                      <small className="text-muted">
                        {500 - loyaltyData.points} points to next free coffee
                      </small>
                    </div>
                    
                    <div className="progress mb-3" style={{ height: '10px' }}>
                      <div 
                        className="progress-bar" 
                        style={{ 
                          width: `${Math.min((loyaltyData.points / 500) * 100, 100)}%`, 
                          backgroundColor: '#ff6f00' 
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-5" data-aos="fade-up">
              {(loyaltyData.stamps >= 10 || loyaltyData.points >= 500) && !loyaltyData.freeCoffee ? (
                <div className="alert alert-success" role="alert">
                  <h4 className="alert-heading">
                    <i className="bi bi-gift me-2"></i>
                    Free Coffee Available!
                  </h4>
                  <p>You've earned a free coffee. Redeem it now!</p>
                  <button 
                    className="btn btn-lg"
                    style={{ backgroundColor: '#ff6f00', color: '#fff3e0' }}
                    onClick={handleRedeem}
                  >
                    Redeem Free Coffee
                  </button>
                </div>
              ) : loyaltyData.freeCoffee ? (
                <div className="alert alert-info" role="alert">
                  <h4 className="alert-heading">
                    <i className="bi bi-check-circle me-2"></i>
                    Enjoy Your Free Coffee!
                  </h4>
                  <p>Your free coffee reward has been redeemed. Keep collecting stamps and points!</p>
                </div>
              ) : (
                <div className="alert alert-warning" role="alert">
                  <h4 className="alert-heading">
                    <i className="bi bi-cup-hot me-2"></i>
                    Keep Going!
                  </h4>
                  <p>
                    {loyaltyData.stamps < 10 && `You're ${10 - loyaltyData.stamps} stamps away from a free coffee!`}
                    {loyaltyData.points < 500 && ` You're ${500 - loyaltyData.points} points away from a free coffee!`}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Loyalty;
