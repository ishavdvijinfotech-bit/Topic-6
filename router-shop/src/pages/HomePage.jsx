import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="container mt-5">
      <div className="p-5 bg-light rounded">
        <h1>Welcome to Router Shop</h1>

        <p>Discover our latest products and shop online.</p>

        <Link to="/products" className="btn btn-primary">
          Explore Products
        </Link>
      </div>
    </div>
  );
}

export default HomePage;