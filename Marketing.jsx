// src/Marketing.jsx
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Marketing() {
  const data = {
    labels: ["Covered", "Uncovered"],
    datasets: [
      {
        data: [70, 30], // replace with dynamic values
        backgroundColor: ["#2ecc71", "#e74c3c"]
      }
    ]
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Marketing Overview</h2>
      <div className="max-w-xs mx-auto">
        <Pie data={data} />
      </div>
    </div>
  );
}
