export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="text-lg font-semibold text-gray-800">BlogApp</span>
        </div>
        <span className="text-sm text-gray-500">Zustand + Axios</span>
      </div>
    </nav>
  );
}