import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function AddProduct({ onAddProduct }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (formData.name && formData.price && formData.image) {
      const newProduct = {
        name: formData.name,
        price: parseInt(formData.price),
        image: formData.image
      };
      onAddProduct(newProduct);
      setFormData({ name: '', price: '', image: '' });
      navigate('/');
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="app-wrapper">
      <Header></Header>

      <main className="app-main">
        <div className="add-product-form-container">
          <h2>Add New Product</h2>
          <form onSubmit={handleAddProduct} className="add-product-form">
            <div className="form-group">
              <label htmlFor="name">Product Name:</label>
              <input 
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter product name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="price">Price:</label>
              <input 
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="Enter price"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="image">Image URL:</label>
              <input 
                type="text"
                id="image"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                placeholder="Enter image URL"
              />
            </div>
            
            <div className="form-buttons">
              <button type="submit" className="submit-btn">Add Product</button>
              <button 
                type="button" 
                className="cancel-btn"
                onClick={() => navigate('/')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer></Footer>
    </div>
  );
}

export default AddProduct;
