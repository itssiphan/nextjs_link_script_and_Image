import Image from 'next/image'
import RiverImage from '@/public/images/river.jpg'

export default function App() {

  return (
    <div className="flex justify-center items-center size-100 bg-red-300 relative">
      {/*<img
        src={RiverImage.src}
        alt="Sample image" 
        fill={true}
        className="object-contain"
      />*/}
      <Image
        src={RiverImage.src}
        alt="Sample image" 
        fill={true}
        className="object-contain"
      />
    </div>
  );
}