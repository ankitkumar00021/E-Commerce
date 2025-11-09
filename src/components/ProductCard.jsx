// import { Link } from 'react-router-dom'

// export default function ProductCard({ product }) {
//   return (
//     <div className="card">
//       <Link to={`/product/${product._id || product.id}`} className="card-imgwrap">
//         <img src={product.image} alt={product.title} />
//       </Link>
//       <div className="card-body">
//         <h3 className="card-title">{product.title}</h3>
//         <div className="card-price">₹{product.price}</div>
//         <Link className="btn" to={`/product/${product._id || product.id}`}>View</Link>
//       </div>
//     </div>
//   )
// }


// src/components/ProductCard.jsx
// src/components/ProductCard.jsx
// src/components/ProductCard.jsx
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { Star } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <Motion.div
      className="card hover:shadow-xl hover:-translate-y-2 transition-all duration-300 rounded-xl overflow-hidden bg-white border border-gray-200"
      whileHover={{ scale: 1.03 }}
    >
      <Link to={`/product/${product._id || product.id}`} className="card-imgwrap block relative">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 object-cover object-center transition-transform duration-500 hover:scale-110"
        />
      </Link>
      <div className="p-4 text-center">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{product.title}</h3>
        <p className="text-gray-500 text-sm mt-1 truncate">{product.description}</p>
        <div className="flex justify-center items-center gap-1 my-2 text-yellow-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill="#facc15" />
          ))}
        </div>
        <div className="text-xl font-bold text-green-600 mb-3">₹{product.price}</div>
        <Link
          to={`/product/${product._id || product.id}`}
          className="inline-block px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          View
        </Link>
      </div>
    </Motion.div>
  );
}
