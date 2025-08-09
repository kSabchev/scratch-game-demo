import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const numbers = Array.from(
    { length: 5 },
    () => Math.floor(Math.random() * 50) + 1
  );
  res.status(200).json({ winningNumbers: numbers });
}
