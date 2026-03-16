import { useEffect, useState } from "react";
import API from "../api/axios";
import { io } from "socket.io-client";
import notificationSound from "../assets/notification.mp3";

const socket = io("https://restaurant-backend-buov.onrender.com");
const audio = new Audio(notificationSound);

function Orders() {

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {

    fetchOrders();

    socket.on("newOrder", (order) => {
      audio.currentTime = 0;
      audio.play();
      setOrders((prev) => [order, ...prev]);
    });

    socket.on("orderUpdated", (updatedOrder) => {
      setOrders((prev) =>
        prev.map((order) =>
          order._id === updatedOrder._id ? updatedOrder : order
        )
      );
    });

    return () => {
      socket.off("newOrder");
      socket.off("orderUpdated");
    };

  }, []);

  return (
    <div>

      <h1>Orders</h1>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        background: "white"
      }}>

        <thead style={{ background: "#f3f4f6" }}>
          <tr>
            <th style={th}>Order ID</th>
            <th style={th}>Customer</th>
            <th style={th}>Address</th>
            <th style={th}>Payment</th>
            <th style={th}>Amount</th>
            <th style={th}>Status</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>

        <tbody>

          {orders.map((order) => (

            <tr key={order._id}>

              <td style={td}>{order._id.slice(-6)}</td>

              <td style={td}>
                {order.user?.name}
              </td>

              <td style={td}>{order.address}</td>

              <td style={td}>
                {order.paymentMethod} ({order.paymentStatus})
              </td>

              <td style={td}>₹{order.totalAmount}</td>

              <td style={td}>
                <StatusBadge status={order.orderStatus} />
              </td>

              <td style={td}>

                <button
                  style={btn}
                  onClick={() => updateStatus(order._id, "preparing")}
                >
                  Preparing
                </button>

                <button
                  style={btn}
                  onClick={() => updateStatus(order._id, "out_for_delivery")}
                >
                  Out
                </button>

                <button
                  style={btn}
                  onClick={() => updateStatus(order._id, "delivered")}
                >
                  Delivered
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

function StatusBadge({ status }) {

  const colors = {
    placed: "#f59e0b",
    preparing: "#3b82f6",
    out_for_delivery: "#6366f1",
    delivered: "#10b981"
  };

  return (
    <span style={{
      background: colors[status] || "#9ca3af",
      color: "white",
      padding: "5px 10px",
      borderRadius: "6px"
    }}>
      {status}
    </span>
  );
}

const th = {
  padding: "12px",
  borderBottom: "1px solid #ddd",
  textAlign: "left"
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #eee"
};

const btn = {
  marginRight: "6px",
  padding: "6px 10px",
  cursor: "pointer"
};

export default Orders;