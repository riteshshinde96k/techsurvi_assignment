import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchProducts, setCategoryFilter } from '../redux/slices/productsSlice'
import { addToCart } from '../redux/slices/cartSlice'

const categoryOptions = [
  { value: 'all', label: 'All' },
  { value: "men's clothing", label: "Men's Clothing" },
  { value: "women's clothing", label: "Women's Clothing" },
  { value: 'jewelery', label: 'Jewelery' },
  { value: 'electronics', label: 'Electronics' },
]

function ProductsPage() {
  const dispatch = useDispatch()
  const { items, status, error, filter } = useSelector((state) => state.products)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [dispatch, status])

  const filtered = items.filter((p) =>
    filter.category === 'all' ? true : p.category === filter.category,
  )

  const handleAddToCart = (product) => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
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

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">Products</h1>
          <select
            value={filter.category}
            onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            {categoryOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {status === 'loading' && <p className="text-sm text-slate-500">Loading products...</p>}
        {status === 'failed' && (
          <p className="text-sm text-red-600">Failed to load products: {error}</p>
        )}

        {status === 'succeeded' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
              >
                <Link to={`/products/${product.id}`} className="flex-1">
                  <div className="flex h-48 items-center justify-center overflow-hidden rounded-md bg-slate-50">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="mt-3 space-y-1">
                    <p className="line-clamp-2 text-sm font-medium text-slate-900">
                      {product.title}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      {product.category}
                    </p>
                    <p className="text-base font-semibold text-emerald-600">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-3 w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default ProductsPage
