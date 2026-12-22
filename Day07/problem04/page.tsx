import Image from "next/image";

const products = [
  { id: 1, name: "Laptop", image: "/window.svg", price: 999 },
  { id: 2, name: "Phone", image: "/globe.svg", price: 699 },
  { id: 3, name: "Tablet", image: "/file.svg", price: 499 },
];

export default function Products() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative h-48 bg-gray-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-4"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{product.name}</h2>
              <p className="text-2xl text-green-600 font-bold">${product.price}</p>
              <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
