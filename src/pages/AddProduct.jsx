import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function AddProduct({ products, setProducts}) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    stock: '',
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
    if (formData.name && formData.stock && formData.price && formData.image) {
      const newProduct = {
        id: products.length + 1,
        name: formData.name,
        stock: parseInt(formData.stock, 10) || 0,
        maxStock: parseInt(formData.stock, 10) || 0,
        price: parseInt(formData.price, 10),
        image: formData.image
      };
      setProducts([...products, newProduct])
      setFormData({ name: '', stock: '', price: '', image: '' });
      navigate('/shop');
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
              <label htmlFor="stock">Stock:</label>
              <input 
                type="number"
                id="stock"
                name="stock"
                value={formData.stock}
                min="0"
                onChange={handleInputChange}
                placeholder="Enter no of stock"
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
                onClick={() => navigate('/shop')}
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
