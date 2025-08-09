import { create } from "zustand";

interface Cell {
  number: number;
  prize: string | null;
  revealed: boolean;
}

interface GameState {
  winningNumbers: number[];
  grid: Cell[];
  score: number;
  attempts: number;
  isWin: boolean;
  difficulty: string;
  fetchGameData: () => void;
  revealCell: (index: number) => void;
  resetGame: () => void;
}

const getPrizePoints = (prize: string | null) => {
  switch (prize) {
    case "coin":
      return 100;
    case "gift":
      return 200;
    case "star":
      return 500;
    default:
      return 0;
  }
};

export const useGameLogic = create<GameState>((set, get) => ({
  winningNumbers: [],
  grid: [],
  score: 0,
  attempts: 10,
  isWin: false,
  difficulty: "normal",

  fetchGameData: async () => {
    const diff = localStorage.getItem("game_difficulty") || "normal";
    set({ difficulty: diff });

    if (process.env.NEXT_PUBLIC_WINNING_NUMBERS_API === "local") {
      const resNum = await fetch("/api/mock/winning-numbers");
      const { winningNumbers } = await resNum.json();
      const resGrid = await fetch("/api/mock/grid");
      const { grid } = await resGrid.json();
      set({ winningNumbers, grid });
    } else {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const res = await fetch(`${apiUrl}/winning-numbers`);
      const { winningNumbers, grid } = await res.json();
      set({ winningNumbers, grid });
    }

    if (process.env.NEXT_PUBLIC_DEBUG_MODE === "true") {
      console.log("[DEBUG] Winning Numbers:", get().winningNumbers);
      console.log("[DEBUG] Grid:", get().grid);
      console.log("[DEBUG] Difficulty:", diff);
    }
  },

  revealCell: (index) => {
    set((state) => {
      const gridCopy = [...state.grid];
      if (!gridCopy[index].revealed && state.attempts > 0) {
        gridCopy[index].revealed = true;
        const points = getPrizePoints(gridCopy[index].prize);
        const newScore = state.score + points;
        const allRevealed = gridCopy.every((cell) => cell.revealed);
        return {
          grid: gridCopy,
          score: newScore,
          attempts: state.attempts - 1,
          isWin: newScore >= 500 || allRevealed,
        };
      }
      return state;
    });
  },

  resetGame: () => {
    set({
      winningNumbers: [],
      grid: [],
      score: 0,
      attempts: 10,
      isWin: false,
    });
    get().fetchGameData();
  },
}));
