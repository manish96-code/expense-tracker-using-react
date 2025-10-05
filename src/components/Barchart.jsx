import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register bar chart modules
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart = ({ spend }) => {
  // Labels for 12 months
  const labels = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  // Group data by month
  let monthlyData = Array(12).fill(0);
  spend.forEach((item) => {
    const monthIndex = new Date(item.date).getMonth(); // 0-11
    monthlyData[monthIndex] += Number(item.amount);
  });

  const data = {
    labels,
    datasets: [
      {
        label: "Monthly Expenses",
        data: monthlyData,
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
          "rgba(255, 159, 64, 0.6)",
          "rgba(199, 199, 199, 0.6)",
          "rgba(255, 99, 71, 0.6)",
          "rgba(60, 179, 113, 0.6)",
          "rgba(106, 90, 205, 0.6)",
          "rgba(244, 164, 96, 0.6)",
          "rgba(47, 79, 79, 0.6)"
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Monthly Expenses (Bar Chart)",
        font: { size: 20 },
      },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return <Bar data={data} options={options} />;
};

export default BarChart;
