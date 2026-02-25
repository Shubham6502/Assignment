import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import { fetchEmployees } from "../services/api";
import L from "leaflet";


delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

export default function MapPage() {
  const [employees, setEmployees] = useState([]);


  const getCityCoords = async (city) => {
    const cached = localStorage.getItem(city);
    if (cached) return JSON.parse(cached);

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${city}`
      );

      const data = await res.json();

      if (data.length) {
        const coords = [
          parseFloat(data[0].lat),
          parseFloat(data[0].lon),
        ];

        localStorage.setItem(city, JSON.stringify(coords));
        return coords;
      }
    } catch (err) {
      console.error("Geocoding error:", err);
    }

    return null;
  };


  useEffect(() => {
    async function loadData() {
      const rows = await fetchEmployees();

      const mapped = await Promise.all(
        rows.map(async (r) => {
          const city = r[2];
          const coords = await getCityCoords(city);

          return {
            name: r[0],
            city,
            coords,
          };
        })
      );

      setEmployees(mapped.filter((e) => e.coords));
    }

    loadData();
  }, []);
  console.log(employees);
  return (
    <div className="min-h-screen">
      <MapContainer
        center={[55.9533456, -3.1883749]}
        zoom={5}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {employees.map((emp, i) => (
          <Marker key={i} position={emp.coords}>
            <Popup>
              <strong>{emp.name}</strong>
              <br />
              {emp.city}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}