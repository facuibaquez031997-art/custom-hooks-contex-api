import { useCart } from '../hooks/useCart'
import { type Producto } from '../interface/types'

interface CardProps {
  product: Producto
}

const Card = ({ product }: CardProps) => {
  const { addItem } = useCart()
  const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2)

  function handleAddToCart(product: Producto) {
    addItem(product)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden w-72 flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
      {/* Imagen */}
      <div className="relative">
        <img src={product.thumbnail} alt={product.title} className="w-full h-48 object-cover" />
        <span className="absolute top-2 left-2 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          -{product.discountPercentage}%
        </span>
        <span className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
          {product.category}
        </span>
      </div>

      {/* Contenido */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-xs text-gray-400 uppercase tracking-wide">{product.brand}</p>
        <h2 className="text-gray-800 font-bold text-base leading-snug line-clamp-2">
          {product.title}
        </h2>
        <p className="text-gray-500 text-sm line-clamp-2">{product.description}</p>

        {/* Rating y Stock */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-yellow-400">
            {'★'.repeat(Math.round(product.rating))}
            {'☆'.repeat(5 - Math.round(product.rating))}
          </span>
          <span className="text-gray-400">({product.rating})</span>
          <span
            className={`ml-auto text-xs font-medium ${product.stock < 10 ? 'text-red-500' : 'text-green-600'}`}
          >
            {product.stock < 10 ? `¡Solo ${product.stock} left!` : `Stock: ${product.stock}`}
          </span>
        </div>

        {/* Precio */}
        <div className="flex items-baseline gap-2 mt-auto">
          <span className="text-2xl font-extrabold text-gray-900">${discountedPrice}</span>
          <span className="text-sm text-gray-400 line-through">${product.price}</span>
        </div>

        <button
          onClick={() => handleAddToCart(product)}
          className="mt-2 w-full bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-semibold py-2 rounded-xl transition-all duration-200 cursor-pointer"
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  )
}

export default Card
