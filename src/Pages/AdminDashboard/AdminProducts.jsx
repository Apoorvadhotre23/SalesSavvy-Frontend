import { useEffect, useState } from "react";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const pageSize = 5;

  function handlePrevious() {
    setCurrentPage(currentPage - 1);
  }

  function handleNext() {
    setCurrentPage(currentPage + 1);
  }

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
          },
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

  if (loading) return <p>Loading products...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="admin-product-section">
      <div className="product-section-header">
        <h2>Product Management</h2>
        <button className="add-product-btn">+ Add Product</button>
      </div>

      <p>{totalItems} Products Available</p>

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
                    <img src={product.image[0]} alt={product.name} width="55" />
                  ) : (
                    "No Image"
                  )}
                </td>

                <td>{product.name}</td>

                <td>₹{Number(product.price).toLocaleString("en-IN")}</td>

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
        <button onClick={handlePrevious} disabled={currentPage === 0}>
          Previous
        </button>

        <span>
          Page {currentPage + 1} of {totalPages}
        </span>

        <button onClick={handleNext} disabled={currentPage === totalPages - 1}>
          Next
        </button>
      </div>
    </div>
  );
}

export default AdminProducts;
