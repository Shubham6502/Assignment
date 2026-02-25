import { useEffect, useState, useMemo } from "react";
import { fetchEmployees } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function List() {
  const [employees, setEmployees] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();
  const EMP_PER_PAGE = 10;


  useEffect(() => {
    fetchEmployees().then((rows) => {
      const formatted = rows.map((row) => ({
        id: row[3],
        name: row[0],
        role: row[1],
        city: row[2],
        doj: row[4],
        salary: row[5],
      }));
      setEmployees(formatted);
    });
  }, []);

  // Search
  const filteredEmployees = useMemo(() => {
    if (!searchId) return employees;
    return employees.filter((emp) => emp.id.toString().includes(searchId));
  }, [employees, searchId]);

  const totalPages = Math.ceil(filteredEmployees.length / EMP_PER_PAGE);

  const currentEmployees = filteredEmployees.slice(
    (currentPage - 1) * EMP_PER_PAGE,
    currentPage * EMP_PER_PAGE,
  );

  const handleCapture = (emp) => {
    navigate(`/details/${emp.id}`, { state: emp });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6">
      {/* Header */}
      <div className="w-full mx-auto mb-8">
        <h1 className="text-4xl font-bold tracking-wide">
          Employee Management Dashboard
        </h1>
        <p className="text-gray-300 mt-2">
          Manage employees and capture verification photos
        </p>
      </div>

      {/* Search Bar */}
     <div className="w-full mx-auto mb-8
  flex flex-col gap-4
  lg:flex-row lg:items-center lg:justify-between">

  {/* Search Input */}
  <input
    type="text"
    placeholder="🔍 Search by Employee ID..."
    value={searchId}
    onChange={(e) => {
      setSearchId(e.target.value);
      setCurrentPage(1);
    }}
    className="
      w-full lg:max-w-md
      px-5 py-3 rounded-xl
      bg-white/10 backdrop-blur-md
      border border-white/20
      focus:outline-none focus:ring-2 focus:ring-indigo-400
      placeholder-gray-300
    "
  />

  {/* Buttons Container */}
  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">

    <button
      onClick={() => navigate("/chart")}
      className="
        w-full sm:w-auto
        px-5 py-3 rounded-xl
        bg-indigo-600 hover:bg-indigo-700
        transition
      "
    >
      📊 Salary Analytics
    </button>

    <button
      onClick={() => navigate("/map")}
      className="
        w-full sm:w-auto
        px-5 py-3 rounded-xl
        bg-purple-600 hover:bg-purple-700
        transition
      "
    >
       Employee Map
    </button>

  </div>
</div>
      {/* Employee Cards */}
      <div className="w-full mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {currentEmployees.map((emp) => (
          <div
            key={emp.id}
            className="
            bg-white/10 backdrop-blur-lg
            border border-white/20
            rounded-2xl p-6
            shadow-xl
            hover:scale-[1.03]
            hover:shadow-2xl
            transition-all duration-300
            "
          >
            {/* Name */}
            <h2 className="text-xl font-semibold mb-3">{emp.name}</h2>

            {/* Info */}
            <div className="space-y-1 text-sm text-gray-200">
              <p>
                <span className="text-gray-400">ID:</span> {emp.id}
              </p>
              <p>
                <span className="text-gray-400">Role:</span> {emp.role}
              </p>
              <p>
                <span className="text-gray-400">City:</span> {emp.city}
              </p>
              <p>
                <span className="text-gray-400">Joining:</span> {emp.doj}
              </p>
              <p className="text-green-400 font-semibold">
                Salary: ₹{emp.salary}
              </p>
            </div>

            {/* Action Button */}
            <button
              onClick={() => handleCapture(emp)}
              className="
              mt-5 w-full py-2 rounded-lg
              bg-gradient-to-r from-indigo-500 to-purple-600
              hover:from-indigo-600 hover:to-purple-700
              transition-all duration-300
              font-medium shadow-lg
              "
            >
              Details
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-10 gap-3 flex-wrap">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`
              px-4 py-2 rounded-lg transition
              ${
                currentPage === index + 1
                  ? "bg-indigo-500 text-white shadow-lg"
                  : "bg-white/10 border border-white/20 hover:bg-white/20"
              }
            `}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
