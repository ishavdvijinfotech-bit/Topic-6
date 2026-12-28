import { useOutletContext } from "react-router-dom";

function ProductDetails() {
  const { product } = useOutletContext();

  return (
    <div>
      <h3>Product Details</h3>

      <h5>{product.name}</h5>

      <p>Product ID: {product.id}</p>

      <p>Price: ${product.price}</p>

      <p>Description: {product.description}</p>
    </div>
  );
}

export default ProductDetails;