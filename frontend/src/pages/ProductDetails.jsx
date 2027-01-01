import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice.js';

function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch();

  const [added, setAdded] = useState(false);
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProduct() {
      setLoading(true)
      setError('')
      setProduct(null)

      try {
        const response = await fetch(`/api/products/${id}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Failed to load products (${response.status})`)
        }

        const data = await response.json()

        const found = data?._id === id;

        if (!found) {
          setError('We could not find this product.')
          return
        }

        setProduct(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(err)
          setError(err.message || 'Unable to load product details.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => controller.abort()
  }, [id])

  const name = product?.name ?? 'Product'
  const category = product?.category ?? 'other'
  const image = product?.imageUrl ?? ''
  const price = product?.price
  const description = product?.description || 'No description is available for this product.'
  const stock = product?.stock

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <Link
          to="/shop"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 transition hover:text-cyan-600 dark:text-cyan-300"
        >
          <span aria-hidden="true">←</span> Back to Shop
        </Link>

        {loading ? (
          <div className="grid animate-pulse gap-8 lg:grid-cols-2">
            <div className="min-h-80 rounded-3xl bg-slate-200 dark:bg-gray-800 sm:min-h-125" />
            <div className="space-y-5 py-4">
              <div className="h-5 w-1/4 rounded bg-slate-200 dark:bg-gray-800" />
              <div className="h-10 w-3/4 rounded bg-slate-200 dark:bg-gray-800" />
              <div className="h-6 w-1/3 rounded bg-slate-200 dark:bg-gray-800" />
              <div className="h-24 rounded bg-slate-200 dark:bg-gray-800" />
            </div>
          </div>
        ) : error ? (
          <section
            role="alert"
            className="rounded-3xl border border-red-200 bg-red-50 px-6 py-16 text-center dark:border-red-900/60 dark:bg-red-950/30"
          >
            <h1 className="text-2xl font-extrabold text-red-700 dark:text-red-400">
              Product unavailable
            </h1>
            <p className="mt-3 text-red-600 dark:text-red-300">{error}</p>
            <Link
              to="/shop"
              className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
            >
              Browse Products
            </Link>
          </section>
        ) : product ? (
          <>
            {/* Product details */}
            <section className="grid gap-8 lg:grid-cols-2 lg:gap-14">

              {/* Image */}
              <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 sm:min-h-125 sm:p-10">
                <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-indigo-100 blur-3xl dark:bg-indigo-950" />
                <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-cyan-100 blur-3xl dark:bg-cyan-950" />

                {image ? (
                  <img
                    src={image}
                    alt={name}
                    className="relative z-10 max-h-112.5 w-full object-contain"
                  />
                ) : (
                  <div className="relative z-10 text-center text-slate-400 dark:text-gray-500">
                    <span className="text-6xl" aria-hidden="true">◇</span>
                    <p className="mt-3">No product image available</p>
                  </div>
                )}
              </div>

              {/* Information */}
              <div className="flex flex-col justify-center py-2 sm:py-6">
                {category && (
                  <span className="w-fit rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950 dark:text-cyan-300">
                    {category}
                  </span>
                )}

                <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  {name}
                </h1>

                {price != null && (
                  <p className="mt-5 text-3xl font-extrabold text-indigo-700 dark:text-cyan-300">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 2,
                    }).format(Number(price))}
                  </p>
                )}

                <div className="mt-6 h-1.5 w-20 rounded-full bg-linear-to-r from-indigo-600 to-cyan-500" />

                <h2 className="mt-7 text-lg font-bold">
                  Product description
                </h2>

                <p className="mt-3 whitespace-pre-line leading-8 text-slate-600 dark:text-gray-400">
                  {description}
                </p>

                {stock != null && (
                  <p className="mt-5 text-sm text-slate-600 dark:text-gray-400">
                    Availability:{' '}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {Number(stock) > 0 ? 'In stock' : 'Out of stock'}
                    </span>
                  </p>
                )}

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                  // TODO: add a checkout id or something to track each checkout separately
                    to="/checkout"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    Buy Now <span aria-hidden="true">→</span>
                  </Link>

                  <button
                    onClick={() => {
                      dispatch(addToCart(product));
                      setAdded(true);

                      setTimeout(() => {
                        setAdded(false);
                      }, 1200);
                    }}
                    className={`
                      inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold transition-all duration-200 ease-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950
                      ${
                        added
                          ? "border-green-500 bg-green-500 text-white shadow-md"
                          : "border-slate-300 bg-white text-slate-900 shadow-sm hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-500 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800 cursor-pointer"
                      }
                    `}
                  >
                    {added ? (
                      <>
                        <span aria-hidden="true">✓</span>
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <span aria-hidden="true">＋</span>
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>

            {/* Trust information */}
            <section className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: '✓',
                  title: 'Product Information',
                  text: 'Review product details before ordering.',
                },
                {
                  icon: '◇',
                  title: 'Shopping Support',
                  text: 'Contact us if you need help with an order.',
                },
                {
                  icon: '↩',
                  title: 'Return Policy',
                  text: 'Review our current return policy.',
                  link: '/return-policy',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300">
                    {item.icon}
                  </span>

                  <h2 className="mt-4 font-bold">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-gray-400">
                    {item.text}
                  </p>

                  {item.link && (
                    <Link
                      to={item.link}
                      className="mt-3 inline-flex text-sm font-bold text-indigo-700 hover:text-cyan-600 dark:text-cyan-300"
                    >
                      Read policy →
                    </Link>
                  )}
                </div>
              ))}
            </section>
              {/* Huge product details paragraph type*/}

              {/* products with smiliar category or price */}
          </>
        ) : null}
      </div>
    </main>
  )
}

export default ProductDetails