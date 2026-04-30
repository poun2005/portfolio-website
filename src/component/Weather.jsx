// import { useState } from "react";
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   useMapEvents,
// } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// import L from "leaflet";
// import markerIcon from "leaflet/dist/images/marker-icon.png";
// import markerShadow from "leaflet/dist/images/marker-shadow.png";

// const customIcon = L.icon({
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });

// function LocationMarker({ coords, onSelectLocation }) {
//   useMapEvents({
//     click(e) {
//       onSelectLocation(e.latlng);
//     },
//   });

//   return coords ? (
//     <Marker position={[coords.lat, coords.lng]} icon={customIcon}>
//       <Popup>Selected Location</Popup>
//     </Marker>
//   ) : null;
// }

// export default function WeatherContext() {
//   const [coords, setCoords] = useState(null);
//   const [weather, setWeather] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const API_KEY = "4dd7b216bb658549668c9734459e1daf";

//   const fetchWeather = async (lat, lon) => {
//     console.log("lat",lat)
//     console.log("lon",lon)
//     try {
//       setLoading(true);

//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
//       );

//       const data = await res.json();

//       if (data.cod !== 200) {
//         alert(data.message || "Weather not found");
//         return;
//       }

//       setWeather(data);
//     } catch (error) {
//       console.log(error);
//       alert("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSelectLocation = (latlng) => {
//     setCoords(latlng);
//     fetchWeather(latlng.lat, latlng.lng);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-8">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-2xl md:text-3xl font-bold text-center mb-6">
//           Weather App
//         </h1>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Map */}
//           <div className="lg:col-span-2 bg-white rounded-xl shadow p-3">
//             <MapContainer
//               center={[13.08, 80.27]}
//               zoom={7}
//               className="w-full h-[350px] md:h-[450px] rounded-lg"
//             >
//               <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//               <LocationMarker
//                 coords={coords}
//                 onSelectLocation={handleSelectLocation}
//               />
//             </MapContainer>
//           </div>

//           {/* Weather Details */}
//           <div className="bg-white rounded-xl shadow p-5">
//             <h2 className="text-xl font-semibold mb-4">Weather Details</h2>

//             {!coords && (
//               <p className="text-gray-500">
//                 Map la oru location click pannunga.
//               </p>
//             )}

//             {loading && <p className="text-blue-600">Loading weather...</p>}

//             {coords && !loading && weather && (
//               <div className="space-y-3">
//                 <p>
//                   <span className="font-semibold">Location:</span>{" "}
//                   {weather.name || "Unknown"}
//                 </p>

//                 <p>
//                   <span className="font-semibold">Latitude:</span>{" "}
//                   {coords.lat.toFixed(4)}
//                 </p>

//                 <p>
//                   <span className="font-semibold">Longitude:</span>{" "}
//                   {coords.lng.toFixed(4)}
//                 </p>

//                 <p>
//                   <span className="font-semibold">Temperature:</span>{" "}
//                   {weather.main.temp}°C
//                 </p>

//                 <p>
//                   <span className="font-semibold">Weather:</span>{" "}
//                   {weather.weather[0].description}
//                 </p>

//                 <p>
//                   <span className="font-semibold">Humidity:</span>{" "}
//                   {weather.main.humidity}%
//                 </p>

//                 <p>
//                   <span className="font-semibold">Wind Speed:</span>{" "}
//                   {weather.wind.speed} m/s
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React from "react";

export default function Weather (){
  return(
    <>

    
    </>
  )
}