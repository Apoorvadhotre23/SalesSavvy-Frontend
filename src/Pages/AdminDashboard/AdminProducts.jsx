
import { useEffect, useState } from "react";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          "http://localhost:8080/api/products?category=",
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();
        setProducts(data.products || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="admin-product-section">

      <div className="product-section-header">
        <h2>Product Management</h2>
        <button className="add-product-btn">
          + Add Product
        </button>
      </div>

      <p>{products.length} Products Available</p>

      <div className="admin-table-wrapper">
        <table className="admin-product-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.productId}>
                <td>
                  {product.image?.length > 0 ? (
                    <img
                      src={product.image[0]}
                      alt={product.name}
                      width="55"
                    />
                  ) : (
                    "No Image"
                  )}
                </td>

                <td>{product.name}</td>

                <td>
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </td>

                <td>{product.stock}</td>

                <td>
                  <button>Edit</button>
                  <button>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default AdminProducts;
