export default function CardGrid() {
  const cards = [
    { title: "Card 1", content: "Content 1", color: "bg-blue-500" },
    { title: "Card 2", content: "Content 2", color: "bg-green-500" },
    { title: "Card 3", content: "Content 3", color: "bg-purple-500" },
    { title: "Card 4", content: "Content 4", color: "bg-red-500" },
    { title: "Card 5", content: "Content 5", color: "bg-yellow-500" },
    { title: "Card 6", content: "Content 6", color: "bg-pink-500" },
  ];
  
  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Card Grid</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div key={index} className={`${card.color} text-white p-6 rounded-lg shadow-lg`}>
            <h2 className="text-xl font-bold mb-2">{card.title}</h2>
            <p>{card.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
