import Image from 'next/image';

const images = [
  { id: 1, src: '/img1.jpg', alt: 'Image 1' },
  { id: 2, src: '/img2.jpg', alt: 'Image 2' },
  { id: 3, src: '/img3.jpg', alt: 'Image 3' },
  { id: 4, src: '/img4.jpg', alt: 'Image 4' },
];

export default function GalleryPage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Gallery</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map(img => (
          <div key={img.id} className="relative h-48">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
