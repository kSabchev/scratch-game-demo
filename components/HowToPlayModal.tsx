import { motion } from "framer-motion";

export default function HowToPlayModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-white p-6 rounded shadow-lg max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">How to Play</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Scratch to reveal the numbers.</li>
          <li>Match with winning numbers to earn points.</li>
          <li>You have limited attempts, so choose wisely.</li>
        </ul>
        <button
          onClick={onClose}
          className="mt-6 px-4 py-2 bg-yellow-500 rounded text-white font-bold"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
}
