
import { useEffect, useState } from "react";
import API from "../api/api";

function AdminProducts() {
  // Store all products from the database
  const [products, setProducts] = useState([]);

  // Store form details
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    brand: "",
    color: "",
    material:"",
    description: "",
    originalPrice: "",
    price: "",
    discount: "",
    stock: "",
    rating: "",
    numberOfReviews: "",
    images: ["", ""],
  });

  // Store the selected product ID for editing
  const [editId, setEditId] = useState(null);

  // Store loading and error messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all products from the backend
  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");
      setProducts(response.data);
    } catch {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  // Load products when the page opens
    useEffect(() => {
        const load = async () => fetchProducts();
        load();
  }, []);

  // Update form values when the user types
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Save a new product or update an existing product
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const productData = {
        ...formData,
        originalPrice: Number(formData.originalPrice),
        price: Number(formData.price),
        discount: Number(formData.discount),
        stock: Number(formData.stock),
        rating: Number(formData.rating),
        numberOfReviews: Number(formData.numberOfReviews),
      };

      if (editId) {
        await API.put(`/products/${editId}`, productData);
      } else {
        await API.post("/products", productData);
      }

      // Clear the form and refresh the product list
      resetForm();
      fetchProducts();
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to save product"
      );
    }
  };

  // Fill the form with the selected product details
  const handleEdit = (product) => {
    setEditId(product._id);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      brand: product.brand || "",
      color: product.color || "",
      material: product.material || "",
      description: product.description || "",
      originalPrice: product.originalPrice || "",
      price: product.price || "",
      discount: product.discount || "",
      stock: product.stock || "",
      rating: product.rating || "",
      numberOfReviews: product.numberOfReviews || "",
      images: product.images || ["", ""],
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete a product from the database
  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${productId}`);
      fetchProducts();
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to delete product"
      );
    }
  };

  // Clear the form after adding, updating or cancelling
  const resetForm = () => {
    setEditId(null);

    setFormData({
      name: "",
      category: "",
      brand: "",
      color: "",
      material: "",
      description: "",
      originalPrice: "",
      price: "",
      discount: "",
      stock: "",
      rating: "",
      numberOfReviews: "",
      images: ["", ""],
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Manage Products
        </h1>

        {error && (
          <p className="bg-red-100 text-center text-red-600 p-3 rounded-lg mb-5">
            {error}
          </p>
        )}

        {/* Add or update product form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow p-6 mb-8"
        >
          <h2 className="text-xl font-semibold mb-5">
            {editId ? "Update Product" : "Add New Product"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {[
              ["name", "Product Name"],
              ["category", "Category"],
              ["brand", "Brand"],
              ["color", "Color"],
              ["material", "Material"],
              ["originalPrice", "Original Price"],
              ["price", "Selling Price"],
              ["discount", "Discount"],
              ["stock", "Stock"],
              ["rating", "Rating"],
              ["numberOfReviews", "Number of Reviews"],
            ].map(([name, label]) => (
              <div key={name}>
                <label className="block text-sm font-medium mb-1">
                  {label}
                </label>

                <input
                  type="text"
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:border-black"
                />
              </div>
            ))}

            {/* Enter the product description */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="3"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:border-black"
              />
            </div>

            {/* Enter existing image paths for now */}
            {[0, 1].map((index) => (
              <div key={index}>
                <label className="block text-sm font-medium mb-1">
                  Product Image {index + 1} Path
                </label>

                    {/* Enter ImageKit URLs for product images */}
                <input
                  type="text"
                  value={formData.images[index] || ""}
                  onChange={(e) => {
                    const updatedImages = [...formData.images];
                    updatedImages[index] = e.target.value;

                    setFormData((previousData) => ({
                      ...previousData,
                      images: updatedImages,
                    }));
                  }}
                  placeholder={`Upload your ImageKit ${index + 1} URL`}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:border-black"
                />
              </div>
            ))}

          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="bg-black text-white px-6 py-3 rounded-lg cursor-pointer  hover:bg-gray-800"
            >
              {editId ? "Update Product" : "Add Product"}
            </button>

            
              <button
                type="button"
                onClick={resetForm}
                className="border px-6 py-3 cursor-pointer rounded-lg"
              >
                cancel
              </button>
            
          </div>
        </form>

        {/* Display all products */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <h2 className="text-xl font-semibold p-6">
            All Products ({products.length})
          </h2>

          {loading ? (
            <p className="p-6 text-gray-500">Loading products...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4">Image</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-t">
                      <td className="p-4">
                        <img
                          src={product.images?.[0]}
                          alt={product.name}
                          className="w-14 h-14 object-contain"
                        />
                      </td>

                      <td className="p-4 font-medium">
                        {product.name}
                      </td>

                      <td className="p-4">
                        ₹{product.price}
                      </td>

                      <td className="p-4">
                        {product.stock}
                      </td>

                      <td className="p-4">
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => handleEdit(product)}
                            className="text-blue-600 cursor-pointer "
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(product._id)}
                            className="text-red-600 cursor-pointer "
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminProducts;
