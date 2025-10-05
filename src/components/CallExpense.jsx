import { collection, getDocs, getFirestore } from "firebase/firestore";
import { app } from "../../firebase";
import { useEffect, useState } from "react";
import LineChart from "./Cart";
import BarChart from "./Barchart";

const CallExpense = () => {
  const dbexpense = getFirestore(app);

  const [spend, setSpend] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      let storeData = await getDocs(collection(dbexpense, "expenses"));
      let result = storeData.docs.map((item) => ({
        ...item,
        id: item.id,
        ...item.data(),
      }));
      setSpend(result);
    };
    fetchData();
  }, []);

  // total amount
  const totalAmount = spend.reduce((sum, item) => sum + Number(item.amount), 0);

  // today's expense
  const todayDate = new Date().toISOString().split("T")[0];
  const todayExpense = spend.filter((item) => item.date == todayDate);
  const todayTotalExpense = todayExpense.reduce(
    (sum, item) => sum + Number(item.amount), 0);

  // monthly expense
  const currentMonth = new Date().toISOString().slice(0, 7);
  const currentMonthExpense = spend.filter((item) =>
    item.date.startsWith(currentMonth));
  const currentMonthTotalExpense = currentMonthExpense.reduce(
    (sum, item) => sum + Number(item.amount), 0);

  let Sno = 1;

  const [chartType, setChartType] = useState("line");
  
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">

      <div className="bg-white p-8 rounded-xl shadow relative">
        <div className="mb-4">
          <select value={chartType} onChange={(e) => setChartType(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg absolute right-10">
            <option value="line">Line Chart</option>
            <option value="bar">Bar Chart</option>
          </select>
        </div>
        {chartType === "line" && <LineChart spend={spend} />}
        {chartType === "bar" && <BarChart spend={spend} />}
      </div>

      <div className="flex gap-6">
        <div className="bg-blue-100 p-6 rounded-2xl shadow text-center flex-1">
          <h2 className="text-lg font-semibold text-gray-700">Spend Today</h2>
          <p className="text-2xl font-bold text-blue-700 mt-2">₹{todayTotalExpense}</p>
        </div>

        <div className="bg-green-100 p-6 rounded-2xl shadow text-center flex-1">
          <h2 className="text-lg font-semibold text-gray-700">Spend This Month</h2>
          <p className="text-2xl font-bold text-green-700 mt-2">₹{currentMonthTotalExpense}</p>
        </div>

        <div className="bg-teal-100 p-6 rounded-2xl shadow text-center flex-1">
          <h2 className="text-lg font-semibold text-gray-700">Total Spend</h2>
          <p className="text-2xl font-bold text-teal-700 mt-2">₹{totalAmount}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Expenses</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border border-gray-200 text-left">S.No</th>
                <th className="px-4 py-2 border border-gray-200 text-left">Title</th>
                <th className="px-4 py-2 border border-gray-200 text-left">Date</th>
                <th className="px-4 py-2 border border-gray-200 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {spend.map((items) => (
                <tr key={items.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border border-gray-200">{Sno++}</td>
                  <td className="px-4 py-2 border border-gray-200">
                    {items.title}
                  </td>
                  <td className="px-4 py-2 border border-gray-200">
                    {items.date}
                  </td>
                  <td className="px-4 py-2 border border-gray-200 text-right">
                    ₹{items.amount}
                  </td>
                </tr>
              ))}
              <tr>
                <th className="px-3 py-2 border border-gray-200" colSpan={2}>
                  Total Amount
                </th>
                <th
                  className="px-3 py-2 border border-gray-200 text-right" colSpan={2}>
                  ₹{totalAmount}
                </th>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CallExpense;
