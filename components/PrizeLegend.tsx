export default function PrizeLegend() {
  return (
    <div className="bg-yellow-300 p-4 rounded shadow-lg">
      <h2 className="text-lg font-bold mb-2">Prizes</h2>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <img
            src="/demo-assets/icons/coin.png"
            alt="Coin"
            className="w-6 h-6"
          />{" "}
          100 Points
        </div>
        <div className="flex items-center gap-2">
          <img
            src="/demo-assets/icons/gift.png"
            alt="Gift"
            className="w-6 h-6"
          />{" "}
          200 Points
        </div>
        <div className="flex items-center gap-2">
          <img
            src="/demo-assets/icons/star.png"
            alt="Star"
            className="w-6 h-6"
          />{" "}
          500 Points
        </div>
      </div>
    </div>
  );
}
