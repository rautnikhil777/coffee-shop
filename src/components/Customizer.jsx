import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from 'react';

const Customizer = () => {
  const [customization, setCustomization] = useState({
    coffeeType: 'Espresso',
    milk: 'Whole Milk',
    size: 'Medium',
    syrup: 'None',
    sugar: 'Regular'
  });

  const [price, setPrice] = useState(4.50);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  useEffect(() => {
    calculatePrice();
  }, [customization]);

  const calculatePrice = () => {
    let basePrice = 4.50;
    
    // Size adjustments
    if (customization.size === 'Small') basePrice -= 0.50;
    if (customization.size === 'Large') basePrice += 1.00;
    
    // Syrup additions
    if (customization.syrup !== 'None') basePrice += 0.75;
    
    // Coffee type adjustments
    if (customization.coffeeType === 'Cold Brew') basePrice += 1.00;
    if (customization.coffeeType === 'Specialty Blend') basePrice += 1.50;
    
    setPrice(basePrice);
  };

  const handleChange = (field, value) => {
    setCustomization(prev => ({ ...prev, [field]: value }));
  };

  const handleAddToCart = () => {
    const order = {
      ...customization,
      price,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('customizedOrder', JSON.stringify(order));
    alert(`Customized coffee added to cart! Price: $${price.toFixed(2)}`);
  };

  const options = {
    coffeeType: ['Espresso', 'Americano', 'Latte', 'Cappuccino', 'Cold Brew', 'Specialty Blend'],
    milk: ['Whole Milk', 'Skim Milk', 'Almond Milk', 'Oat Milk', 'Soy Milk', 'Coconut Milk'],
    size: ['Small', 'Medium', 'Large'],
    syrup: ['None', 'Vanilla', 'Caramel', 'Hazelnut', 'Mocha', 'Pumpkin Spice'],
    sugar: ['No Sugar', 'Less Sugar', 'Regular', 'Extra Sugar']
  };

  return (
    <section id="customizer" className="py-5" style={{ backgroundColor: '#fff8e1' }}>
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-4 fw-bold" style={{ color: '#3e2723' }}>Customize Your Coffee</h2>
          <p className="lead" style={{ color: '#5d4037' }}>
            Create your perfect cup with our custom coffee builder
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="row g-4">
              {Object.entries(options).map(([field, values]) => (
                <div key={field} className="col-md-6">
                  <label className="form-label fw-bold" style={{ color: '#3e2723' }}>
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  <select 
                    className="form-select"
                    value={customization[field]}
                    onChange={(e) => handleChange(field, e.target.value)}
                  >
                    {values.map(value => (
                      <option key={value} value={value}>{value}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <div className="text-center mt-4">
              <div className="alert alert-info" role="alert">
                <h4 className="alert-heading">Your Custom Coffee</h4>
                <p className="mb-0">
                  {customization.size} {customization.coffeeType} with {customization.milk}
                  {customization.syrup !== 'None' && `, ${customization.syrup} syrup`}
                  {customization.sugar !== 'Regular' && `, ${customization.sugar}`}
                </p>
                <hr />
                <p className="mb-0">
                  <strong>Price: ${price.toFixed(2)}</strong>
                </p>
              </div>
              
              <button 
                className="btn btn-lg"
                style={{ backgroundColor: '#3e2723', color: '#fff3e0' }}
                onClick={handleAddToCart}
              >
                <i className="bi bi-cart-plus me-2"></i>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Customizer;
