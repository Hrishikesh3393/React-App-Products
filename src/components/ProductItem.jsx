import { useEffect, useState } from "react";
import "./ProductItem.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const controller = new AbortController();
    async function loadProducts() {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomproducts",
          { signal: controller.signal },
        );
        const data = await response.json();
        setProducts(data.data.data);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
    return () => {
      controller.abort();
    };
  }, []);
  return (
    <>
      {loading && (
        <div className="products-loader" role="status" aria-live="polite">
          <span className="loader-ring"></span>
          <span>Loading products...</span>
        </div>
      )}
      <h1>Products Catlog</h1>
      <div className="products-container">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="product-thumbnail"
            />

            <h3 className="product-title">{product.title}</h3>
            <p className="product-category">{product.category}</p>
            <p className="product-price">${product.price}</p>

            <div className="product-images">
              {product.images.map((img, index) => (
                <img key={index} src={img} alt={`product-${index}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
      ;
    </>
  );
}

export default Product;
