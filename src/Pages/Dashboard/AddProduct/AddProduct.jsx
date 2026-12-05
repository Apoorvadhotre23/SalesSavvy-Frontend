import { useEffect, useState } from "react";
import "./AddProduct.css";
import ProductSuccess from "../ProductSuccess/ProductSuccess.jsx";



function AddProduct() {

  const [categories, setCategories] = useState([]);

  // Product form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isProductAdded, setIsProductAdded] = useState(false);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch(
          "http://localhost:8080/api/categories",
          {
            method: "GET",
            credentials: "include"
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }

        const data = await response.json();
        setCategories(data);

      } catch (error) {
        console.log(error);
      }
    }

    fetchCategories();
  }, []);


async function handleSubmit(e) {
  e.preventDefault();

  try {
    const productData = {
      name: name,
      description: description,
      price: Number(price),
      stock: Number(stock),
      categoryId: Number(categoryId),
      imageUrls: imageUrl.trim() ? [imageUrl.trim()] : []
    };

    const response = await fetch(
      "http://localhost:8080/api/products",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(productData)
      }
    );

    if (!response.ok) {
      throw new Error("Failed to add product");
    }

    setIsProductAdded(true);

  } catch (error) {
    alert(error.message);
  }
}


if (isProductAdded) {
    return (
      <ProductSuccess
        onBackToProducts={() => setIsProductAdded(false)}
      />
    );
  }


  return (
    <div className="add-product-container" onSubmit={handleSubmit}>

      <h2>Add New Product</h2>

      <form className="add-product-form">

        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter product name"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter product description"
            rows="4"
          />
        </div>

        <div className="form-row">

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
            />
          </div>

          <div className="form-group">
            <label>Stock</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="Enter stock quantity"
            />
          </div>

        </div>

        <div className="form-group">
          <label>Category</label>

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category.categoryId} value={category.categoryId}>
                {category.categoryName}
              </option>
            ))}

          </select>
        </div>

        <div className="form-group">
          <label>Product Image URL</label>

          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Enter product image URL"
          />
        </div>

        <button type="submit" className="save-product-btn" >
          Add Product
        </button>

      </form>

    </div>
  );
}

export default AddProduct;