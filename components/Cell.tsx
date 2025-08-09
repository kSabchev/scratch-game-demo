import { motion } from "framer-motion";
import { useGameLogic } from "../hooks/useGameLogic";

export default function Cell({ index, cell }: any) {
  const { revealCell } = useGameLogic();

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      onClick={() => revealCell(index)}
      className="w-16 h-16 bg-gray-300 rounded flex items-center justify-center font-bold cursor-pointer"
    >
      {cell.revealed ? cell.number : "?"}
    </motion.div>
  );
}
