import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-xl font-bold text-indigo-600">
              WriteFlow
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="#features" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">Features</Link>
            <Link href="#pricing" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">Pricing</Link>
            <Link href="#faq" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">FAQ</Link>
          </nav>
          <div className="flex items-center">
            <Link href="/start" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-md text-sm font-medium transition-colors shadow-sm">
              시작하기
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
