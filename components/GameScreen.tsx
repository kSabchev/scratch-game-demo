import { useRouter } from "next/router";
import MuteToggle from "./MuteToggle";
import { useGameLogic } from "../hooks/useGameLogic";
import WinningNumbers from "./WinningNumbers";
import PrizeLegend from "./PrizeLegend";
import ScratchGrid from "./ScratchGrid";

export default function GameScreen() {
  const router = useRouter();
  const { attempts, resetGame } = useGameLogic();

  return (
    <div className="min-h-screen flex bg-yellow-100 p-4">
      {/* Left column */}
      <div className="flex flex-col items-center w-1/4">
        <WinningNumbers />
        <PrizeLegend />
      </div>

      {/* Center grid */}
      <div className="flex-1 flex justify-center items-center">
        <ScratchGrid />
      </div>

      {/* Right column */}
      <div className="w-1/4 flex flex-col items-center gap-4">
        <div className="text-xl font-bold">Attempts Left: {attempts}</div>
        <MuteToggle />
        <button
          onClick={() => {
            resetGame();
            router.push("/");
          }}
          className="px-4 py-2 bg-gray-700 text-white rounded shadow"
        >
          Reset Game
        </button>
      </div>
    </div>
  );
}
