import { useCart } from '../hooks/useCart'

const Navbar = () => {
  const { totalItems } = useCart()

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </span>
          <span className="text-lg font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
            ShopApp
          </span>
        </a>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
          <li>
            <a href="/" className="hover:text-indigo-600 transition-colors">
              Inicio
            </a>
          </li>
          <li>
            <a href="/productos" className="hover:text-indigo-600 transition-colors">
              Productos
            </a>
          </li>
          <li>
            <a href="/ofertas" className="hover:text-indigo-600 transition-colors">
              Ofertas
            </a>
          </li>
        </ul>

        {/* Carrito */}
        <button className="relative p-2 rounded-xl hover:bg-indigo-50 transition-colors group">
          <svg
            className="w-6 h-6 text-gray-700 group-hover:text-indigo-600 transition-colors"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z"
            />
          </svg>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
              {totalItems > 99 ? '99+' : totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
