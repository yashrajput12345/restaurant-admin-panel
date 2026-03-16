import { Link } from "react-router-dom";
import { FaTachometerAlt, FaShoppingCart, FaUtensils, FaList } from "react-icons/fa";

function Sidebar() {

  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#1f2937",
      color: "white",
      padding: "20px"
    }}>

      <h2 style={{ marginBottom: 30 }}>Admin Panel</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: 15 }}>

        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          <FaTachometerAlt /> Dashboard
        </Link>

        <Link to="/orders" style={{ color: "white", textDecoration: "none" }}>
          <FaShoppingCart /> Orders
        </Link>

        <Link to="/menu" style={{ color: "white", textDecoration: "none" }}>
          <FaUtensils /> Menu Items
        </Link>

        <Link to="/categories" style={{ color: "white", textDecoration: "none" }}>
          <FaList /> Categories
        </Link>

      </nav>

    </div>
  );
}

export default Sidebar;