import Sidebar from "./Sidebar";

function AdminLayout({ children }) {

  return (
    <div style={{ display: "flex" }}>

      <Sidebar />

      <div style={{
        flex: 1,
        padding: "20px",
        background: "#f3f4f6",
        minHeight: "100vh"
      }}>
        {children}
      </div>

    </div>
  );
}

export default AdminLayout;