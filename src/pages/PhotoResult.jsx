import { useEffect, useState } from "react";

export default function PhotoResult() {
  const [photo, setPhoto] = useState(null);
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const savedPhoto = localStorage.getItem("capturedPhoto");
    const savedEmployee = localStorage.getItem("capturedEmployee");

    if (savedPhoto) setPhoto(savedPhoto);
    if (savedEmployee) setEmployee(JSON.parse(savedEmployee));
  }, []);

  if (!photo)
    return (
      <div className="min-h-screen flex items-center justify-center">
        No Photo Captured
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white flex items-center justify-center p-6">

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8 text-center">

        <h1 className="text-3xl font-bold mb-6">
          Captured Employee Photo
        </h1>

        {employee && (
          <p className="mb-4 text-gray-300">
            {employee.name} (ID: {employee.id})
          </p>
        )}

        <img
          src={photo}
          alt="Captured"
          className="rounded-xl shadow-xl max-w-md"
        />

      </div>
    </div>
  );
}