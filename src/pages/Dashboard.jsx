import { useEffect, useState } from "react";
import API from "../api/axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {

  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  const fetchData = async () => {
    try {

      const orderRes = await API.get("/orders");
      const menuRes = await API.get("/menu");

      setOrders(orderRes.data);
      setMenuItems(menuRes.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (o) => o.orderStatus !== "delivered"
  ).length;

  const revenue = orders.reduce(
    (sum, o) => sum + o.totalAmount,
    0
  );

  // Orders by day
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  const ordersByDay = new Array(7).fill(0);

  orders.forEach(order => {

    const day = new Date(order.createdAt).getDay();

    const index = day === 0 ? 6 : day - 1;

    ordersByDay[index]++;

  });

  const chartData = {
    labels: days,
    datasets: [
      {
        label: "Orders",
        data: ordersByDay
      }
    ]
  };

  return (
    <div>

      <h1>Dashboard</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: "20px",
        marginTop: "20px"
      }}>

        <Card title="Total Orders" value={totalOrders} />
        <Card title="Pending Orders" value={pendingOrders} />
        <Card title="Revenue" value={`₹${revenue}`} />
        <Card title="Menu Items" value={menuItems.length} />

      </div>

      <div style={{
        background:"white",
        marginTop:"40px",
        padding:"20px",
        borderRadius:"10px"
      }}>

        <h2>Orders by Day</h2>

        <Bar data={chartData} />

      </div>

    </div>
  );
}

function Card({ title, value }) {

  return (
    <div style={{
      background:"white",
      padding:"25px",
      borderRadius:"10px",
      boxShadow:"0 2px 6px rgba(0,0,0,0.1)"
    }}>

      <h3>{title}</h3>

      <h2>{value}</h2>

    </div>
  );
}

export default Dashboard;