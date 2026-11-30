import { Roboto } from 'next/font/google';

const robotoLight = Roboto({ weight: '300', subsets: ['latin'] });
const robotoRegular = Roboto({ weight: '400', subsets: ['latin'] });
const robotoBold = Roboto({ weight: '700', subsets: ['latin'] });

export default function MultiFontPage() {
  return (
    <div className="p-4">
      <h1 className={`text-4xl mb-4 ${robotoBold.className}`}>Bold Heading</h1>
      <p className={`text-lg mb-4 ${robotoRegular.className}`}>Regular text</p>
      <p className={`${robotoLight.className}`}>Light text</p>
    </div>
  );
}
