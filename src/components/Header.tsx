export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-black bg-opacity-80 backdrop-blur-md z-50 flex items-center justify-between px-6 py-4">
      <h1 className="text-2xl font-bold text-red-600 text-center">StreamLite</h1>
      <nav className="space-x-6 text-sm font-medium">
        <a href="/" className="hover:text-red-500">Home</a>
        <a href="#" className="hover:text-red-500">TV Shows</a>
        <a href="#" className="hover:text-red-500">Movies</a>
        <a href="#" className="hover:text-red-500">My List</a>
      </nav>
    </header>
  );
}