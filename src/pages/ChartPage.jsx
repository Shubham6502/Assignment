import { useEffect, useState, useMemo } from "react";
import { fetchEmployees } from "../services/api";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ChartPage() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalbars, setTotalBars] = useState(10);

  const EMP_PER_PAGE = totalbars;
  useEffect(() => {
    fetchEmployees().then((rows) => {
      const formatted = rows.map((r) => ({
        name: r[0],
        salary: Number(r[5].slice(1).replace(/,/g, "")),
      }));

      setEmployees(formatted);
    });
  }, []);

  const totalPages = Math.ceil(employees.length / EMP_PER_PAGE);

  const currentEmployees = useMemo(() => {
    return employees.slice(
      (currentPage - 1) * EMP_PER_PAGE,
      currentPage * EMP_PER_PAGE
    );
  }, [employees, currentPage, totalbars]);

  const chartData = useMemo(() => {
    return {
      labels: currentEmployees.map((e) => e.name),
      datasets: [
        {
          label: "Employee Salary",
          data: currentEmployees.map((e) => e.salary),
          backgroundColor: "rgba(99,102,241,0.7)",
          borderRadius: 8,
        },
      ],
    };
  }, [currentEmployees]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-slate-900 p-10 text-white">
      <h1 className="text-3xl font-bold mb-8">
        Employee Salary Analytics
      </h1>

       <div className="mb-4">
  <label
    htmlFor="totalBars"
    className="block text-sm font-medium text-white"
  >
    Number of Bars:
  </label>

  <input
    type="number"
    id="totalBars"
    value={totalbars}
    min={10}
    max={employees.length}
    step={1}
    onChange={(e) => {
      const value = Number(e.target.value);

      // prevent invalid values
      if (!value || value < 10) return;

      setTotalBars(value);
    }}  className="border text-center"/>
</div>
      <div className="bg-white p-8 rounded-xl">
        <Bar data={chartData} />
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 gap-2">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === i + 1
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}