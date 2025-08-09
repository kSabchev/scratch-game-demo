import { motion } from "framer-motion";
import { useRouter } from "next/router";
import Confetti from "react-confetti";
import { useGameLogic } from "../hooks/useGameLogic";

export default function ResultScreen() {
  const router = useRouter();
  const { score, isWin, resetGame } = useGameLogic();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-yellow-100 relative">
      {isWin && <Confetti />}
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 50 }}
        className={`text-6xl font-bold ${
          isWin ? "text-green-600" : "text-red-600"
        }`}
      >
        {isWin ? "You Won!" : "Better Luck Next Time"}
      </motion.h1>
      <p className="mt-4 text-2xl">Score: {score}</p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          resetGame();
          router.push("/");
        }}
        className="mt-6 px-6 py-3 bg-yellow-500 rounded text-white font-bold shadow-lg"
      >
        Play Again
      </motion.button>
    </div>
  );
}
