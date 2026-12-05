import { useEffect, useState } from "react";
import AdminLayout from "../AdminLayout/AdminLayout.jsx";
import AddProduct from "../AddProduct/AddProduct.jsx";
import "./AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const [showAddProduct, setShowAddProduct] = useState(false);

  const pageSize = 5;

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:8080/api/products/paged?page=${currentPage}&size=${pageSize}`,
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
        setTotalPages(data.totalPages);
        setTotalItems(data.totalItems);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [currentPage]);

  function handlePrevious() {
    setCurrentPage(currentPage - 1);
  }

  function handleNext() {
    setCurrentPage(currentPage + 1);
  }

  return (
    <AdminLayout>

      <div className="admin-product-section">

        {showAddProduct ? (
          <AddProduct />
        ) : (
          <>
            <div className="product-section-header">
              <h2>Product Management</h2>

              <button
                className="add-product-btn"
                onClick={() => setShowAddProduct(true)}
              >
                + Add Product
              </button>
            </div>

            <p>{totalItems} Products Available</p>

            {loading ? (
              <p>Loading products...</p>
            ) : error ? (
              <p>{error}</p>
            ) : (
              <>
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

                <div className="pagination">
                  <button
                    onClick={handlePrevious}
                    disabled={currentPage === 0}
                  >
                    Previous
                  </button>

                  <span>
                    Page {currentPage + 1} of {totalPages}
                  </span>

                  <button
                    onClick={handleNext}
                    disabled={currentPage >= totalPages - 1}
                  >
                    Next
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {showAddProduct && (
          <button
            className="back-products-btn"
            onClick={() => setShowAddProduct(false)}
          >
            Back to Products
          </button>
        )}

      </div>

    </AdminLayout>
  );
}

export default AdminProducts;