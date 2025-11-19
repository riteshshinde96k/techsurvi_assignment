import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { clearCart, removeFromCart, updateQuantity } from '../redux/slices/cartSlice'

function CartPage() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    return {
      subtotal,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
    }
  }, [items])

  const handleQuantityChange = (id, value) => {
    const qty = Number(value)
    if (!Number.isNaN(qty) && qty > 0) {
      dispatch(updateQuantity({ id, quantity: qty }))
    }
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
        <h1 className="mb-4 text-2xl font-semibold">Cart</h1>

        {items.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            Your cart is empty.{' '}
            <Link to="/" className="font-medium text-slate-900">
              Continue shopping
            </Link>
            .
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-[2fr,1fr]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-md bg-slate-50">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 text-sm">
                    <div>
                      <p className="line-clamp-2 font-medium text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500">Qty</span>
                        <input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                          className="w-16 rounded-md border border-slate-300 px-2 py-1 text-sm"
                        />
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="text-xs font-medium text-red-600 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 text-sm">
              <h2 className="text-base font-semibold">Order Summary</h2>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Items</span>
                <span className="font-medium text-slate-900">{totals.count}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-semibold text-slate-900">
                  ${totals.subtotal.toFixed(2)}
                </span>
              </div>
              <button
                onClick={() => dispatch(clearCart())}
                className="mt-2 w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                Clear Cart
              </button>
              <button
                className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Checkout (dummy)
              </button>
            </aside>
          </div>
        )}
      </main>
    </div>
  )
}

export default CartPage
