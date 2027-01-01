
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'

function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProducts() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch('/api/products/', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Failed to load products (${response.status})`)
        }

        const data = await response.json()

        if (!Array.isArray(data)) {
          throw new Error('Unexpected product data received from the server.')
        }

        setProducts(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(err)
          setError(err.message || 'Unable to load products.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProducts()

    return () => controller.abort()
  }, [])

  const categories = useMemo(() => {
    const names = products
      .map((product) => {
        const value = product.category
        return typeof value === 'string' ? value : value?.name
      })
      .filter(Boolean)

    return ['All', ...new Set(names)]
  }, [products])

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()

    const result = products.filter((product) => {
      const name = String(
        product.name ?? product.title ?? ''
      ).toLowerCase()

      const description = String(
        product.description ?? ''
      ).toLowerCase()

      const categoryValue =
        typeof product.category === 'string'
          ? product.category
          : product.category?.name ?? ''

      const matchesSearch =
        !query ||
        name.includes(query) ||
        description.includes(query) ||
        String(categoryValue).toLowerCase().includes(query)

      const matchesCategory =
        category === 'All' || categoryValue === category

      return matchesSearch && matchesCategory
    })

    if (sort === 'price-low') {
      result.sort(
        (a, b) => Number(a.price ?? 0) - Number(b.price ?? 0)
      )
    } else if (sort === 'price-high') {
      result.sort(
        (a, b) => Number(b.price ?? 0) - Number(a.price ?? 0)
      )
    } else if (sort === 'name') {
      result.sort((a, b) =>
        String(a.name ?? a.title ?? '').localeCompare(
          String(b.name ?? b.title ?? '')
        )
      )
    }

    return result
  }, [products, search, category, sort])

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-indigo-700 via-blue-700 to-cyan-600 px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16 lg:px-16">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-200">
            Discover something new
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Find your next <span className="text-cyan-200">favorite.</span>
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-blue-50 sm:text-lg">
            Explore the NexCart collection and find products that
            fit your needs, style, and everyday life.
          </p>

          <Link
            to="/"
            className="mt-7 inline-flex rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
          >
            ← Back to Home
          </Link>
        </section>

        {/* Search and filters */}
        <section className="py-10 sm:py-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                The collection
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
                Shop all products
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-gray-400">
                Search, filter, and discover your next great find.
              </p>
            </div>

            {!loading && !error && (
              <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                {filteredProducts.length} of {products.length} products
              </p>
            )}
          </div>

          <div className="mt-7 grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:p-5 md:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">
                Search products
              </span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name or description..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold">
                Category
              </span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-950"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold">
                Sort by
              </span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-950"
              >
                <option value="featured">Default order</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </div>
        </section>

        {/* Product grid */}
        <section className="pb-12 sm:pb-16">
          {loading ? (
            <div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              aria-label="Loading products"
            >
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
                >
                  <div className="h-52 rounded-xl bg-slate-200 dark:bg-gray-800" />
                  <div className="mt-5 h-5 w-3/4 rounded bg-slate-200 dark:bg-gray-800" />
                  <div className="mt-3 h-4 w-1/3 rounded bg-slate-200 dark:bg-gray-800" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-5 py-12 text-center dark:border-red-900/60 dark:bg-red-950/30"
            >
              <h3 className="text-xl font-bold text-red-700 dark:text-red-400">
                Unable to load products
              </h3>
              <p className="mt-3 text-sm text-red-600 dark:text-red-300">
                {error}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="mt-5 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                Try again
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 px-5 py-16 text-center dark:border-gray-700">
              <h3 className="text-xl font-bold">No products found</h3>
              <p className="mt-3 text-slate-600 dark:text-gray-400">
                Try another search term or category.
              </p>
              <button
                onClick={() => {
                  setSearch('')
                  setCategory('All')
                  setSort('featured')
                }}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <div key={product._id ?? product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Shop
