import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-800">
      <h1 className="text-xl font-bold text-white">switch fast</h1>
      <nav>
        <ul className="flex space-x-4">
          <li><Link href="/" className="text-blue-500 hover:underline">Home</Link></li>
          <li><Link href="/about" className="text-blue-500 hover:underline">About</Link></li>
          <li><Link href="/contact" className="text-blue-500 hover:underline">Contact</Link></li>
        </ul>
      </nav>
    </header>
  )
}