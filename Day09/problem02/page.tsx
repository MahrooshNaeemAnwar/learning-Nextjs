export default function ResponsiveGrid() {
  const cards = [1, 2, 3, 4, 5, 6];
  
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Responsive Grid</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card} className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold">Card {card}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
