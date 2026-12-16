export default function TextAlign() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Text Alignment</h1>
      
      <div className="space-y-4">
        <div className="bg-gray-100 p-4">
          <p className="text-left">Left aligned text</p>
        </div>
        <div className="bg-gray-200 p-4">
          <p className="text-center">Center aligned text</p>
        </div>
        <div className="bg-gray-300 p-4">
          <p className="text-right">Right aligned text</p>
        </div>
        <div className="bg-gray-400 p-4">
          <p className="text-justify">
            Justified text - this text will be aligned to both left and right margins. 
            This is useful for paragraphs where you want clean edges on both sides.
          </p>
        </div>
      </div>
    </div>
  );
}
