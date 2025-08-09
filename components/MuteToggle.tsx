import { useState, useEffect } from "react";

export default function MuteToggle() {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("game_muted");
    if (saved) setMuted(saved === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("game_muted", muted.toString());
  }, [muted]);

  return (
    <button
      onClick={() => setMuted((prev) => !prev)}
      className="px-4 py-2 bg-gray-700 text-white rounded shadow"
    >
      {muted ? "Unmute" : "Mute"}
    </button>
  );
}
