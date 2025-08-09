import { useGameLogic } from "../hooks/useGameLogic";

export default function WinningNumbers() {
  const { winningNumbers } = useGameLogic();
  return (
    <div className="bg-yellow-300 p-4 rounded shadow-lg mb-4">
      <h2 className="text-lg font-bold mb-2">Winning Numbers</h2>
      <div className="grid grid-cols-5 gap-2">
        {winningNumbers.map((num, idx) => (
          <div key={idx} className="bg-white rounded p-2 text-center font-bold">
            {num}
          </div>
        ))}
      </div>
    </div>
  );
}
