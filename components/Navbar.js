import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold">
          MySite
        </div>

        <div className="flex space-x-6">
          <Link href="/" className="hover:text-blue-200 transition">Home</Link>
          <Link href="/about" className="hover:text-blue-200 transition">About</Link>
          <Link href="/contact" className="hover:text-blue-200 transition">Contact</Link>
        </div>
      </div>
    </nav>
  )
}