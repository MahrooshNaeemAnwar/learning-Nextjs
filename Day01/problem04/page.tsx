export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Problem 4a: Colored Box */}
      <div className="bg-blue-500 text-white p-4 rounded-lg mb-4">
        Blue Box
      </div>
      
      {/* Problem 4b: Bigger Box */}
      <div className="bg-green-500 text-white p-8 rounded-lg mb-4 text-xl">
        Green Bigger Box
      </div>
      
      {/* Problem 4c: Border wala Box */}
      <div className="bg-white border-2 border-red-500 text-red-500 p-4 rounded-lg mb-4">
        Red Border Box
      </div>
      
      {/* Problem 4d: Shadow wala Box */}
      <div className="bg-white shadow-lg p-4 rounded-lg">
        Box with Shadow
      </div>
    </div>
  );
}
