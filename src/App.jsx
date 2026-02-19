import React, { useState, useEffect, useCallback } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch Products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
  }, []);

  // 🔍 Search Filter
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  // ❤️ Add to Favorites
  const toggleFavorite = useCallback((product) => {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  }, []);

  // 🔄 Loading & Error
  if (loading) return <h2 className="text-center mt-10">Loading...</h2>;


  return (
    <div className="p-5 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-5 text-center">
        Smart Product Explorer
      </h1>

      <h3 className="mb-3">❤️ Favorites: {favorites.length}</h3>

      {/* 🔍 Search */}
      {!selectedProduct && (
        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 rounded w-full mb-5"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}

      {/* 📦 Product List */}
      {!selectedProduct && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded shadow"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-40 mx-auto object-contain"
              />
              <h2 className="font-semibold mt-3">{product.title}</h2>
              <p className="text-green-600 font-bold">${product.price}</p>
              <p>⭐ {product.rating.rate}</p>

              <button
                onClick={() => setSelectedProduct(product)}
                className="bg-blue-500 text-white px-3 py-1 rounded mt-2 mr-2"
              >
                View Details
              </button>

              <button
                onClick={() => toggleFavorite(product)}
                className="bg-black text-white px-3 py-1 rounded mt-2"
              >
                {favorites.find((item) => item.id === product.id)
                  ? "Remove ❤️"
                  : "Add ❤️"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 📄 Product Details */}
      {selectedProduct && (
        <div className="border p-5 rounded shadow">
          <button
            onClick={() => setSelectedProduct(null)}
            className="mb-3 bg-gray-500 text-white px-3 py-1 rounded"
          >
            Back
          </button>

          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            className="h-60 mx-auto object-contain"
          />
          <h2 className="text-xl font-bold mt-4">
            {selectedProduct.title}
          </h2>
          <p className="text-green-600 font-bold text-lg">
            ${selectedProduct.price}
          </p>
          <p className="mt-2">{selectedProduct.description}</p>
          <p className="mt-2">⭐ {selectedProduct.rating.rate}</p>
        </div>
      )}
    </div>
  );
}

export default App;
