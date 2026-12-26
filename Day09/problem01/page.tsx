export default function Home() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl lg:text-5xl font-bold text-center">
        Responsive Heading
      </h1>
      <p className="text-sm md:text-base lg:text-lg text-gray-600 text-center mt-4">
        This text changes size based on screen width.
      </p>
    </div>
  );
}
