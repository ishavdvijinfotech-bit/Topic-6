import {
  NavLink,
  Outlet,
  useParams,
} from "react-router-dom";

import products from "../data/products";

function ProductLayout() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <h2 className="text-danger">Product Not Found!</h2>
        <p>Invalid product ID: {id}</p>
        <NavLink to="/products" className="btn btn-primary">
          Back to Products
        </NavLink>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>{product.name}</h2>

      <div className="mb-3">
        <NavLink
          to="."
          end
          className={({ isActive }) =>
            `btn me-2 ${
              isActive ? "btn-primary" : "btn-outline-primary"
            }`
          }
        >
          Details
        </NavLink>

        <NavLink
          to="reviews"
          className={({ isActive }) =>
            `btn ${
              isActive ? "btn-primary" : "btn-outline-primary"
            }`
          }
        >
          Reviews
        </NavLink>
      </div>

      <div className="card p-4">
        <Outlet context={{ product }} />
      </div>
    </div>
  );
}

export default ProductLayout;