import { useEffect, useState } from "react";

const StatusBar = () => {
  const [isOnline, setIsOnline] = useState(true);

  function handelOnline() {
    setIsOnline(true);
  }

  function handleOffilne() {
    setIsOnline(false);
  }

  useEffect(() => {
    window.addEventListener("online", handelOnline);
    window.addEventListener("offline", handleOffilne);

    // Cleanup function
    return () => {
      window.removeEventListener("online", handelOnline);
      window.removeEventListener("offline", handleOffilne);
    };
  }, []);
  return (
    <div>
      <h1>{isOnline ? "✅ Online" : "❌ Disconnected"}</h1>
    </div>
  );
};

export default StatusBar;
