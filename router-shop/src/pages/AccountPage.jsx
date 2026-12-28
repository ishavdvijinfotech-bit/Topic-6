import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

function AccountPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h2>My Account</h2>

        <h5>Welcome, {user?.name}!</h5>

        <p>Email: {user?.email}</p>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default AccountPage;