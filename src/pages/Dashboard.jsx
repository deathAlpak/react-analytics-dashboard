import { useEffect, useState } from "react";
import { fetchUsers, fetchProducts } from "../services/api";

import StatCard from "../components/StatCard/StatCard";
import Loader from "../components/Loader/Loader";
import ChartBlock from "../components/ChartBlock/ChartBlock";

function Dashboard() {
  const [usersCount, setUsersCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const users = await fetchUsers();
        const products = await fetchProducts();

        setUsersCount(users.total);
        setProductsCount(products.total);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // данные для графиков
  const usersChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Users",
        data: [120, 190, 300, 500, 420, 610],
        borderColor: "#6366f1",
        backgroundColor: "#6366f1",
        tension: 0.4,
      },
    ],
  };

  const salesChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [4000, 3200, 5000, 4800, 5300, 6200],
        backgroundColor: "#22c55e",
      },
    ],
  };

  if (loading) return <Loader />;
  if (error) return <p style={{ padding: 20 }}>{error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Overview</h2>

      {/* карточки */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginTop: 20,
          flexWrap: "wrap",
        }}
      >
        <StatCard title="Users" value={usersCount} />
        <StatCard title="Products" value={productsCount} />
        <StatCard title="Revenue" value="$12,430" />
        <StatCard title="Orders" value="320" />
      </div>

      {/* графики */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
          marginTop: 30,
        }}
      >
        <ChartBlock
          title="Users Growth"
          type="line"
          data={usersChartData}
        />

        <ChartBlock
          title="Sales by Month"
          type="bar"
          data={salesChartData}
        />
      </div>
    </div>
  );
}

export default Dashboard;
