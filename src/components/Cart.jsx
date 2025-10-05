import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const LineChart = ({ spend }) => {
  // Labels for 12 months
  const labels = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  let monthlyData = Array(12).fill(0);
  spend.forEach((item) => {
    const monthIndex = new Date(item.date).getMonth(); // 0-11
    monthlyData[monthIndex] += Number(item.amount);
  });

  // Chart data
  const data = {
    labels,
    datasets: [
      {
        label: "Monthly Expenses",
        data: monthlyData,
        fill: false,
        backgroundColor: "rgba(75,192,192,0.4)",
        borderColor: "rgba(75,192,192,1)",
        tension: 0.4,
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Expenses Over 12 Months",
        font: { size: 20 },
      },
    },
  };

  return <Line data={data} options={options} />;
};

export default LineChart;
