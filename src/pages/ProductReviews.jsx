import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function ProductReviews({ products, reviewsByProductId, onAddReview }) {
  const navigate = useNavigate();
  const { productId } = useParams();
  const numericProductId = Number(productId);

  const product = useMemo(() => {
    return (products || []).find((p) => p.id === numericProductId);
  }, [products, numericProductId]);

  const reviews = (reviewsByProductId && reviewsByProductId[numericProductId]) || [];

  const [reviewForm, setReviewForm] = useState({
    name: '',
    rating: '',
    comment: '',
  });
  const [reviewErrors, setReviewErrors] = useState({});

  const validateReview = (values) => {
    const errors = {};

    const name = values.name.trim();
    const comment = values.comment.trim();
    const ratingNum = Number(values.rating);

    if (!name) errors.name = 'Name is required';
    else if (name.length < 2) errors.name = 'Name must be at least 2 characters';
    else if (name.length > 30) errors.name = 'Name must be 30 characters or less';

    if (!values.rating) errors.rating = 'Rating is required';
    else if (!Number.isFinite(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      errors.rating = 'Rating must be between 1 and 5';
    }

    if (!comment) errors.comment = 'Comment is required';
    else if (comment.length < 10) errors.comment = 'Comment must be at least 10 characters';
    else if (comment.length > 250) errors.comment = 'Comment must be 250 characters or less';

    return errors;
  };

  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setReviewForm((prev) => ({ ...prev, [name]: value }));
    setReviewErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const errors = validateReview(reviewForm);
    setReviewErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const newReview = {
      id: `${numericProductId}-${Date.now()}`,
      name: reviewForm.name.trim(),
      rating: Number(reviewForm.rating),
      comment: reviewForm.comment.trim(),
      createdAt: new Date().toISOString(),
    };

    if (typeof onAddReview === 'function') {
      onAddReview(numericProductId, newReview);
    }

    setReviewForm({ name: '', rating: '', comment: '' });
    setReviewErrors({});
  };

  return (
    <div className="app-wrapper">
      <Header />

      <main className="app-main">
        <div className="add-product-form-container" style={{ maxWidth: 900 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <h2 style={{ marginBottom: 0, textAlign: 'left' }}>Product Reviews</h2>
            <button className="cancel-btn" type="button" onClick={() => navigate('/shop')}>
              Back
            </button>
          </div>

          {!product ? (
            <p className="reviews-empty" style={{ marginTop: 14 }}>
              Product not found.
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 16, marginTop: 18 }}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '140px',
                  height: '140px',
                  objectFit: 'contain',
                  background: '#f9f9f9',
                  borderRadius: 12,
                  padding: 10,
                  border: '1px solid #edf0ff',
                }}
              />
              <div>
                <h3 style={{ marginBottom: 8, color: '#111827' }}>{product.name}</h3>
                <p style={{ marginBottom: 6, fontWeight: 800, color: '#667eea' }}>₹{product.price}</p>
                <p style={{ color: 'gray' }}>Stock Available: {product.stock}</p>
              </div>
            </div>
          )}

          {product && (
            <div className="reviews-section" style={{ borderTop: 'none', paddingTop: 0, marginTop: 18 }}>
              <form className="review-form" onSubmit={handleSubmitReview} noValidate>
                <div className="review-form-grid">
                  <div className="review-field">
                    <label htmlFor="review-name">Name</label>
                    <input
                      id="review-name"
                      name="name"
                      type="text"
                      value={reviewForm.name}
                      onChange={handleReviewChange}
                      placeholder="Your name"
                    />
                    {reviewErrors.name && <p className="field-error">{reviewErrors.name}</p>}
                  </div>

                  <div className="review-field">
                    <label htmlFor="review-rating">Rating</label>
                    <select
                      id="review-rating"
                      name="rating"
                      value={reviewForm.rating}
                      onChange={handleReviewChange}
                    >
                      <option value="">Select</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                    </select>
                    {reviewErrors.rating && <p className="field-error">{reviewErrors.rating}</p>}
                  </div>
                </div>

                <div className="review-field">
                  <label htmlFor="review-comment">Comment</label>
                  <textarea
                    id="review-comment"
                    name="comment"
                    value={reviewForm.comment}
                    onChange={handleReviewChange}
                    placeholder="Write a short review (10–250 characters)"
                    rows={3}
                  />
                  {reviewErrors.comment && <p className="field-error">{reviewErrors.comment}</p>}
                </div>

                <button className="review-submit-btn" type="submit">
                  Submit Review
                </button>
              </form>

              <div className="reviews-list" style={{ marginTop: 14 }}>
                {reviews.length === 0 ? (
                  <p className="reviews-empty">No reviews yet. Be the first to review!</p>
                ) : (
                  reviews.map((r) => (
                    <div key={r.id} className="review-item">
                      <div className="review-meta">
                        <span className="review-name">{r.name}</span>
                        <span className="review-rating">
                          {'★'.repeat(r.rating)}
                          {'☆'.repeat(5 - r.rating)}
                        </span>
                      </div>
                      <p className="review-comment">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductReviews;

