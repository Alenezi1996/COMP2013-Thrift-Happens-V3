import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
export default function NavBar() {
  const { currentUser, isAuthenticated, handleLogout } = useAuth();
  return (
    <div className="NavBar">
      <Link to={"/"}>
        <img src="src\assets\images\logo.png" alt="" width="150px" />
      </Link>
      {!isAuthenticated && (
        <div>
          <Link to="/Login">Login</Link>
          <br />
          <Link to="/register">Register</Link>
        </div>
      )}
      {currentUser?.role === "customer" && <Link to="/shop">Shop</Link>}
      {currentUser?.role === "customer" && (
        <Link to="/admin">Inventory Management</Link>
      )}

      {isAuthenticated && (
        <div>
          <p>Welcome {currentUser?.username}</p>
          <button onClick={() => handleLogout()}> Logout </button>
        </div>
      )}
    </div>
  );
}
