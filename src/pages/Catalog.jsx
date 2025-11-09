// import ProductCard from '../components/ProductCard.jsx'
// import { useAppStore } from '../store/AppStore.jsx'

// export default function Catalog() {
//   const { products } = useAppStore()
//   return (
//     <div className="container">
//       <h2>Products</h2>
//       <div className="grid">
//         {products.map((p) => (
//           <ProductCard key={p._id || p.id} product={p} />
//         ))}
//       </div>
//     </div>
//   )
// }

// src/pages/Catalog.jsx
import ProductCard from '../components/ProductCard.jsx'
import { useAppStore } from '../store/AppStore.jsx'
import { motion as Motion } from 'framer-motion'

export default function Catalog() {
  const { products } = useAppStore()

  return (
    <Motion.div
      className="container mx-auto px-4 py-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Our Products
      </h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No products available yet. Please add some items.
        </p>
      ) : (
        <Motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {products.map((p) => (
            <Motion.div
              key={p._id || p.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <ProductCard product={p} />
            </Motion.div>
          ))}
        </Motion.div>
      )}
    </Motion.div>
  )
}

