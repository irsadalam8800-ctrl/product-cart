import { Link } from "react-router-dom";
import "./Navbar.css";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🛒 Shopping Cart
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Products</Link>
        </li>

        <li>
          <Link to="/cart">Cart</Link>
        </li>

        <li>
          <Link to="/wishlist">Wishlist</Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;