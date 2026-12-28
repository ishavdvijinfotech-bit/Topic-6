
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import products from "../data/products";

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Read values from URL
  const search = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "default";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const productsPerPage = 4;

  // Update URL parameters
  const updateParams = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // Reset pagination when search or sort changes
    if (key !== "page") {
      params.set("page", "1");
    }

    setSearchParams(params);
  };

  // Search products
  let filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Sort products
  if (sort === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "name") {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  // Pagination
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const validPage = Math.min(page, Math.max(totalPages, 1));

  const startIndex = (validPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const handleBuyNow = (product) => {
    dispatch(addToCart(product));
    navigate("/cart");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Shop Products</h2>

      {/* Search */}
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              updateParams("search", e.target.value)
            }
          />
        </div>

        {/* Sort */}
        <div className="col-md-6">
          <select
            className="form-select"
            value={sort}
            onChange={(e) =>
              updateParams("sort", e.target.value)
            }
          >
            <option value="default">Default Sorting</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Product list */}
      <div className="row">
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <div className="col-md-3 mb-4" key={product.id}>
              <div className="card h-100">
                <div className="card-body">
                  <h5>{product.name}</h5>
                  <p>{product.description}</p>
                  <p className="fw-bold">${product.price}</p>

                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => dispatch(addToCart(product))}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => handleBuyNow(product)}
                  >
                    Buy Now
                  </button>

                  <Link
                    to={`/products/${product.id}`}
                    className="btn btn-outline-dark btn-sm mt-2 d-block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-danger">No products found.</p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav>
          <ul className="pagination justify-content-center">
            <li className={`page-item ${validPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() =>
                  updateParams("page", String(validPage - 1))
                }
              >
                Previous
              </button>
            </li>

            {Array.from({ length: totalPages }, (_, index) => (
              <li
                key={index}
                className={`page-item ${
                  validPage === index + 1 ? "active" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() =>
                    updateParams("page", String(index + 1))
                  }
                >
                  {index + 1}
                </button>
              </li>
            ))}

            <li
              className={`page-item ${
                validPage === totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() =>
                  updateParams("page", String(validPage + 1))
                }
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      )}

      <p className="text-muted">
        Showing {currentProducts.length} of {filteredProducts.length} products
      </p>
    </div>
  );
}

export default ProductsPage;
