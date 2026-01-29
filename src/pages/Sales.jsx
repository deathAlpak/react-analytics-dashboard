import { useState } from "react";
import ChartBlock from "../components/ChartBlock/ChartBlock";

function Sales() {
  const [period, setPeriod] = useState("6m");

  const salesDataByPeriod = {
    "3m": {
      labels: ["Apr", "May", "Jun"],
      data: [4800, 5300, 6200],
    },
    "6m": {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      data: [4000, 3200, 5000, 4800, 5300, 6200],
    },
    "12m": {
      labels: [
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
      ],
      data: [
        2800, 3100, 3600, 4200, 4600, 5000,
        4000, 3200, 5000, 4800, 5300, 6200,
      ],
    },
  };

  const chartData = {
    labels: salesDataByPeriod[period].labels,
    datasets: [
      {
        label: "Revenue",
        data: salesDataByPeriod[period].data,
        backgroundColor: "#22c55e",
      },
    ],
  };

  const totalRevenue = salesDataByPeriod[period].data.reduce(
    (sum, value) => sum + value,
    0
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Sales Analytics</h2>

      {/* фильтр */}
      <div style={{ margin: "20px 0", display: "flex", gap: 10 }}>
        <button
          onClick={() => setPeriod("3m")}
          className={period === "3m" ? "btn-active" : "btn"}
        >
          3 months
        </button>
        <button
          onClick={() => setPeriod("6m")}
          className={period === "6m" ? "btn-active" : "btn"}
        >
          6 months
        </button>
        <button
          onClick={() => setPeriod("12m")}
          className={period === "12m" ? "btn-active" : "btn"}
        >
          12 months
        </button>
      </div>

      <p style={{ marginBottom: 20 }}>
        <strong>Total revenue:</strong> ${totalRevenue}
      </p>

      <ChartBlock title="Revenue" type="bar" data={chartData} />
    </div>
  );
}

export default Sales;
