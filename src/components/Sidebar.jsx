import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        background: "#111",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>Admin Panel</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <Link to="/">Dashboard</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/menu">Menu Items</Link>
        <Link to="/orders">Orders</Link>
      </nav>
    </div>
  );
}

export default Sidebar;