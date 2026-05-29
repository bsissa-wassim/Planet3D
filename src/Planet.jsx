import { useState, useEffect } from "react";
import Globe from "react-globe.gl";

export default function Planet() {
  const [clickedPoint, setClickedPoint] = useState(null);

  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleGlobeClick = async (coords) => {
    const lat = coords.lat;
    const lng = coords.lng;

    setClickedPoint({
      lat,
      lng,
      loading: true,
      error: null,
    });

    try {
      const response = await fetch(
        `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&formatted=0`
      );

      const data = await response.json();

      setClickedPoint({
        lat,
        lng,
        sunrise: data.results.sunrise,
        sunset: data.results.sunset,
        loading: false,
        error: null,
      });
    } catch (error) {
      setClickedPoint({
        lat,
        lng,
        loading: false,
        error: "Erreur lors de la récupération des données.",
      });
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "black",
        position: "fixed",
        top: 0,
        left: 0,
      }}
    >
      <Globe
        width={size.width}
        height={size.height}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        onGlobeClick={handleGlobeClick}
      />

      {clickedPoint && (
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            background: "white",
            color: "black",
            padding: "15px",
            borderRadius: "10px",
            fontFamily: "Arial",
            zIndex: 10,
            minWidth: "260px",
          }}
        >
          <h3>Informations solaires</h3>

          <p>
            <strong>Latitude :</strong> {clickedPoint.lat.toFixed(2)}
          </p>

          <p>
            <strong>Longitude :</strong> {clickedPoint.lng.toFixed(2)}
          </p>

          {clickedPoint.loading && <p>Chargement...</p>}

          {clickedPoint.error && (
            <p style={{ color: "red" }}>{clickedPoint.error}</p>
          )}

          {!clickedPoint.loading && !clickedPoint.error && clickedPoint.sunrise && (
            <>
              <p>
                <strong>Sunrise :</strong>{" "}
                {new Date(clickedPoint.sunrise).toLocaleTimeString()}
              </p>

              <p>
                <strong>Sunset :</strong>{" "}
                {new Date(clickedPoint.sunset).toLocaleTimeString()}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}