import { useEffect, useRef } from "react";
import mapImage from "../assets/map.jpg";

const Map = () => {
  const myRef = useRef(null);

  useEffect(() => {
    myRef.current.setZoomLevel(0.5);
  });
  return (
    <div>
      <div>
        <img src={mapImage} alt="map" width={400} ref={myRef} />
      </div>
    </div>
  );
};

export default Map;
