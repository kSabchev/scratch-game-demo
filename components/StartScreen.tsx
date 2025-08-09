import { motion } from "framer-motion";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import HowToPlayModal from "./HowToPlayModal";
import useLocalStorage from "../hooks/useLocalStorage";

export default function StartScreen() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useLocalStorage(
    "game_difficulty",
    "normal"
  );
  const [showModal, setShowModal] = useState(false);

  const handleStart = () => {
    router.push("/game");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-200 relative overflow-hidden">
      <motion.h1
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 50 }}
        className="text-6xl font-bold mb-8 text-yellow-800"
      >
        Scratch & Win
      </motion.h1>

      <div className="mb-6">
        <label className="block mb-2 font-semibold">Select Odds:</label>
        <select
          className="p-2 rounded border"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="easy">Big Chance to Win</option>
          <option value="normal">Realistic Outcome</option>
        </select>
      </div>

      <div className="flex gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          className="px-6 py-3 bg-yellow-500 rounded text-white font-bold shadow-lg"
        >
          Start Game
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowModal(true)}
          className="px-6 py-3 bg-gray-500 rounded text-white font-bold shadow-lg"
        >
          How to Play
        </motion.button>
      </div>

      {showModal && <HowToPlayModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
