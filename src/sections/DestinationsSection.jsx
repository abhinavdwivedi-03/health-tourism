
import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import "../styles/DestinationsSection.css";

/* =====================================
   CITY DATA
===================================== */

const cities = [
  {
    number: "01",
    name: "New Delhi",
    code: "DEL",
    region: "NORTH INDIA",
    coordinates: [28.6139, 77.209],
    description: "For patients from Central Asia, Iraq and Africa.",
    image:
      "https://images.pexels.com/photos/30032907/pexels-photo-30032907.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    number: "02",
    name: "Mumbai",
    code: "BOM",
    region: "WEST INDIA",
    coordinates: [19.076, 72.8777],
    description: "A key gateway for the Gulf and East Africa.",
    image:
      "https://www.saudivisaagency.in/uploads/2025/10/53609069_1759744264_mumbai.webp",
  },
  {
    number: "03",
    name: "Bengaluru",
    code: "BLR",
    region: "SOUTH INDIA",
    coordinates: [12.9716, 77.5946],
    description: "Access to leading hospitals across South India.",
    image:
      "https://www.theindiaforum.in/sites/default/files/field/image/2022/06/21/vidhanasoudabangalore-1591340017-1591340017.jpg",
  },
  {
    number: "04",
    name: "Chennai",
    code: "MAA",
    region: "SOUTH INDIA",
    coordinates: [13.0827, 80.2707],
    description: "A convenient gateway for Sri Lanka and South-East Asia.",
    image:
      "https://s7ap1.scene7.com/is/image/incredibleindia/marina-beach-chennai-tamil-nadu-blog-ntr-body?qlt=82&ts=1726654973030",
  },
  {
    number: "05",
    name: "Hyderabad",
    code: "HYD",
    region: "SOUTH-CENTRAL INDIA",
    coordinates: [17.385, 78.4867],
    description:
      "An important gateway for patients seeking specialised care across South and Central India.",
    image:
      "https://s7ap1.scene7.com/is/image/incredibleindia/2-charminar_hyderabad_telangana-1-city-hero?qlt=82&ts=1742190636845",
  },
];

/* =====================================
   MAP MARKERS
===================================== */

const cityIcon = L.divIcon({
  className: "gateway-marker",
  html: '<span class="gateway-marker-dot"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const activeCityIcon = L.divIcon({
  className: "gateway-marker active",
  html: '<span class="gateway-marker-dot"></span>',
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

/* =====================================
   MAP CONTROLLER
===================================== */

function MapController({ selectedCity }) {
  const map = useMap();

  useEffect(() => {
    if (selectedCity) {
      map.flyTo(selectedCity.coordinates, 6, {
        duration: 1.2,
      });
    }
  }, [map, selectedCity]);

  return null;
}

/* =====================================
   DESTINATIONS SECTION
===================================== */

function DestinationsSection() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const selected = cities.find(
    (city) => city.code === selectedCity
  );

  const selectCity = (city) => {
    setSelectedCity(city.code);
  };

  return (
    <section className="destinations-section" id="destinations">

      {/* SECTION HEADER */}

      <div className="destinations-header">

        <div>
          <p className="destinations-label">
            YOUR GATEWAY TO INDIA
          </p>

          <h2>
            International
            <br />
            <span>Gateway Cities</span>
          </h2>
        </div>

        <p className="destinations-description">
          Discover five major international gateways connecting patients
          from around the world to trusted healthcare destinations in India.
        </p>

      </div>

      {/* MAIN LAYOUT */}

      <div
        className={`gateway-layout ${
          isFullscreen ? "map-fullscreen" : ""
        }`}
      >

        {/* MAP AREA */}

        <div className="gateway-map-wrap">

          <div className="gateway-map-heading">
            <span>EXPLORE INDIA</span>
            <span>05 INTERNATIONAL GATEWAYS</span>
          </div>

          <div className="gateway-map">

            <MapContainer
              center={[21.5, 78.5]}
              zoom={4}
              minZoom={3}
              maxZoom={12}
              scrollWheelZoom={true}
              zoomControl={false}
              className="leaflet-map"
            >

              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <ZoomControl position="bottomleft" />

              <MapController selectedCity={selected} />

              {cities.map((city) => (
                <Marker
                  key={city.code}
                  position={city.coordinates}
                  icon={
                    selectedCity === city.code
                      ? activeCityIcon
                      : cityIcon
                  }
                  eventHandlers={{
                    click: () => selectCity(city),
                  }}
                >

                  <Popup>
                    <strong>{city.name}</strong>
                    <br />
                    {city.code}
                  </Popup>

                </Marker>
              ))}

            </MapContainer>

          </div>

          {/* MAP FOOTER */}

          <div className="gateway-map-footer">

            <span>
              <i></i>
              International gateway city
            </span>

            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen
                ? "Exit fullscreen ↙"
                : "Expand map ↗"}
            </button>

          </div>

        </div>

        {/* CITY PANEL */}

        <aside className="gateway-panel">

          <div className="gateway-panel-heading">

            <p>CONNECTING THE WORLD</p>

            <h3>
              5 major international gateway cities
            </h3>

            <span>
              Select a city to explore its location
            </span>

          </div>

          {/* CITY LIST */}

          <div className="gateway-city-list">

            {cities.map((city) => (

              <button
                type="button"
                className={`gateway-city-card ${
                  selectedCity === city.code ? "selected" : ""
                }`}
                key={city.code}
                onClick={() => selectCity(city)}
                aria-pressed={selectedCity === city.code}
              >

                <span className="gateway-city-number">
                  {city.number}
                </span>

                {/* CITY IMAGE */}

                <div className="gateway-city-image">

                  <img
                    src={city.image}
                    alt={`${city.name} city`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />

                </div>

                {/* CITY DETAILS */}

                <span className="gateway-city-info">

                  <span className="gateway-city-topline">

                    <strong>{city.name}</strong>

                    <span className="gateway-airport-code">
                      {city.code}
                    </span>

                  </span>

                  <span className="gateway-city-region">
                    {city.region}
                  </span>

                  <span className="gateway-city-description">
                    {city.description}
                  </span>

                </span>

                <span className="gateway-city-arrow">
                  ↗
                </span>

              </button>

            ))}

          </div>

          {/* PANEL FOOTER */}

          <div className="gateway-panel-footer">

            <span>INDIA · INTERNATIONAL ACCESS</span>

            <span>AUREVIA PATIENT CONCIERGE</span>

          </div>

        </aside>

      </div>

    </section>
  );
}

export default DestinationsSection;
