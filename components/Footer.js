import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-6 mt-8">
      <div className="container mx-auto text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <Link href="/" className="hover:text-gray-300 transition">Home</Link>
          <Link href="/about" className="hover:text-gray-300 transition">About</Link>
          <Link href="/contact" className="hover:text-gray-300 transition">Contact</Link>
        </div>

        <p className="text-gray-400">
        </p>
      </div>
    </footer>
  )
}