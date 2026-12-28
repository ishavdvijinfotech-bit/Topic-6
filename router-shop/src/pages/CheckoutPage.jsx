import { useSelector } from "react-redux";

function CheckoutPage() {
  const cart = useSelector((state) => state.cart.items);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h2>Checkout</h2>

        {cart.length === 0 ? (
          <div className="alert alert-info">
            Your cart is empty.
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} className="border-bottom py-2">
                <h5>{item.name}</h5>
                <p>
                  ${item.price} × {item.quantity}
                </p>
              </div>
            ))}

            <h4 className="mt-3">Total: ${total}</h4>

            <button className="btn btn-success mt-2">
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CheckoutPage;