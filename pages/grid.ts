import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const prizes = ["coin", "gift", "star", null];
  const grid = Array.from({ length: 20 }, () => {
    const prize = prizes[Math.floor(Math.random() * prizes.length)];
    return {
      number: Math.floor(Math.random() * 50) + 1,
      prize,
    };
  });
  res.status(200).json({ grid });
}
