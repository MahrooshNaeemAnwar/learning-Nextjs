export default function FontWeights() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Font Weights</h1>
      
      <div className="space-y-2">
        <p className="font-thin text-lg">font-thin (100)</p>
        <p className="font-light text-lg">font-light (300)</p>
        <p className="font-normal text-lg">font-normal (400)</p>
        <p className="font-medium text-lg">font-medium (500)</p>
        <p className="font-semibold text-lg">font-semibold (600)</p>
        <p className="font-bold text-lg">font-bold (700)</p>
        <p className="font-extrabold text-lg">font-extrabold (800)</p>
        <p className="font-black text-lg">font-black (900)</p>
      </div>
    </div>
  );
}
