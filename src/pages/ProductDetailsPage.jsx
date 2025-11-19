import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { fetchProductById } from '../redux/slices/productsSlice'
import { addToCart } from '../redux/slices/cartSlice'

function ProductDetailsPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selected, status, error } = useSelector((state) => state.products)

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id))
    }
  }, [dispatch, id])

  const handleAddToCart = () => {
    if (!selected) return
    dispatch(
      addToCart({
        id: selected.id,
        title: selected.title,
        price: selected.price,
        image: selected.image,
      }),
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-xl font-semibold tracking-tight">
            Techsurvi Store
          </Link>
          <Link
            to="/cart"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Cart
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6">
        {status === 'loading' && <p className="text-sm text-slate-500">Loading product...</p>}
        {status === 'failed' && (
          <p className="text-sm text-red-600">Failed to load product: {error}</p>
        )}

        {status === 'succeeded' && selected && (
          <div className="grid gap-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
            <div className="flex items-center justify-center">
              <div className="flex h-80 w-full items-center justify-center overflow-hidden rounded-md bg-slate-50">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                {selected.category}
              </p>
              <h1 className="text-2xl font-semibold text-slate-900">{selected.title}</h1>
              <p className="text-base text-slate-700">{selected.description}</p>
              <p className="text-2xl font-semibold text-emerald-600">
                ${selected.price.toFixed(2)}
              </p>
              {selected.rating && (
                <p className="text-sm text-slate-600">
                  Rating: <span className="font-medium">{selected.rating.rate}</span> / 5
                  <span className="text-slate-400"> ({selected.rating.count} reviews)</span>
                </p>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Add to Cart
                </button>
                <Link
                  to="/cart"
                  className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                >
                  Go to Cart
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default ProductDetailsPage
