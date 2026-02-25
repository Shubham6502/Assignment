import { useLocation, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import Webcam from "react-webcam";

export default function Details() {
  const { state: emp } = useLocation();
  const navigate = useNavigate();
  const webcamRef = useRef(null);

  const [showCamera, setShowCamera] = useState(false);

  // Capture image
  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();

 
    localStorage.setItem("capturedPhoto", imageSrc);
    localStorage.setItem("capturedEmployee", JSON.stringify(emp));

    navigate("/photo");
  };

  if (!emp) return <div>No Employee Data</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 text-white p-8">

      <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8">

        {/* Header */}
        <h1 className="text-3xl font-bold mb-6">
          Employee Details
        </h1>

        {/* Employee Info Grid */}
        <div className="grid md:grid-cols-2 gap-6 text-lg">

          <Detail label="Employee ID" value={emp.id} />
          <Detail label="Name" value={emp.name} />
          <Detail label="Role" value={emp.role} />
          <Detail label="City" value={emp.city} />
          <Detail label="Date of Joining" value={emp.doj} />
          <Detail label="Salary" value={`₹ ${emp.salary}`} />

        </div>

        {/* Capture Button */}
        {!showCamera && (
          <button
            onClick={() => setShowCamera(true)}
            className="mt-8 px-6 py-3 rounded-xl
            bg-gradient-to-r from-indigo-500 to-purple-600
            hover:scale-105 transition shadow-xl"
          >
            Capture Live Photo
          </button>
        )}

        {/* Camera Section */}
        {showCamera && (
          <div className="mt-8 flex flex-col items-center gap-4">

            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="rounded-xl shadow-2xl border border-white/20"
            />

            <button
              onClick={capturePhoto}
              className="px-6 py-3 rounded-lg bg-green-500 hover:bg-green-600 transition"
            >
              Capture & Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Small reusable UI component
function Detail({ label, value }) {
  return (
    <div className="bg-white/5 p-4 rounded-lg border border-white/10">
      <p className="text-gray-400 text-sm">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}