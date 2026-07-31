import { useProducts } from '../hooks/useProducts'
import Card from '../components/Card'

const Home = () => {
  const { error, loading, products } = useProducts({ search: '' })

  if (loading)
    return (
      <div className="h-screen flex justify-center items-center bg-black text-white text-3xl font-bold">
        {' '}
        Cargando...
      </div>
    )

  if (error)
    return (
      <div className="h-screen flex justify-center items-center bg-black text-white text-3xl font-bold">
        {' '}
        {error}{' '}
      </div>
    )

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8">Productos</h1>
      <div className="flex flex-wrap justify-center gap-6">
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Home
