import "./StatCard.css";
import { formatNumber } from "../../utils/formatters";

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <p className="stat-title">{title}</p>
      <h2 className="stat-value">
        {typeof value === "number" ? formatNumber(value) : value}
      </h2>
    </div>
  );
}

export default StatCard;
