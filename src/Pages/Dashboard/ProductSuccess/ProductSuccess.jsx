
import "./ProductSuccess.css";

function ProductSuccess({ onBackToProducts }) {
  return (
    <div className="product-success-container">
      <div className="product-success-card">

        <div className="success-icon">✓</div>

        <h2>Product Added Successfully!</h2>

        <p>
          Your product has been added to SalesSavvy.
        </p>

        <button onClick={onBackToProducts}>
          Back to Products
        </button>

      </div>
    </div>
  );
}

export default ProductSuccess;
