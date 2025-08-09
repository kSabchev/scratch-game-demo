import { useGameLogic } from "../hooks/useGameLogic";
import Cell from "./Cell";

export default function ScratchGrid() {
  const { grid } = useGameLogic();

  return (
    <div className="grid grid-cols-5 gap-4">
      {grid.map((cell, idx) => (
        <Cell key={idx} index={idx} cell={cell} />
      ))}
    </div>
  );
}
