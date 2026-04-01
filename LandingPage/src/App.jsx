import './App.css';
import Accordian from "./components/LandingPage";

function App() {
  return (
    <>
      <Accordian />
    </>
  )
}

export default App; 

// import React, { useState, useEffect, useMemo } from "react";

// const mockProducts = [
//   { id: 1, name: "Laptop", price: 50000, category: "Electronics", image: "https://via.placeholder.com/150" },
//   { id: 2, name: "Phone", price: 20000, category: "Electronics", image: "https://via.placeholder.com/150" },
//   { id: 3, name: "Shirt", price: 1000, category: "Clothing", image: "https://via.placeholder.com/150" },
//   { id: 4, name: "Shoes", price: 3000, category: "Footwear", image: "https://via.placeholder.com/150" },
//   { id: 5, name: "Watch", price: 5000, category: "Accessories", image: "https://via.placeholder.com/150" },
// ];

// export default function App() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [loading, setLoading] = useState(true);

//   // Simulate API call
//   useEffect(() => {
//     setTimeout(() => {
//       setProducts(mockProducts);
//       setLoading(false);
//     }, 1000);
//   }, []);

//   const categories = ["All", ...new Set(mockProducts.map(p => p.category))];

//   const filteredProducts = useMemo(() => {
//     return products.filter(product => {
//       const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
//       const matchCategory = category === "All" || product.category === category;
//       return matchSearch && matchCategory;
//     });
//   }, [products, search, category]);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Latest at eGov</h1>

//       {/* Search + Filter */}
//       <div className="flex gap-4 mb-4">
//         <input
//           type="text"
//           placeholder="Search products..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border p-2 rounded w-full"
//         />

//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="border p-2 rounded"
//         >
//           {categories.map(cat => (
//             <option key={cat} value={cat}>{cat}</option>
//           ))}
//         </select>
//       </div>

//       {/* Loading */}
//       {loading && <p>Loading products...</p>}

//       {/* No Results */}
//       {!loading && filteredProducts.length === 0 && (
//         <p>No results found</p>
//       )}

//       {/* Product Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//         {filteredProducts.map(product => (
//           <div key={product.id} className="border p-4 rounded shadow">
//             <img src={product.image} alt={product.name} className="w-full h-32 object-cover mb-2" />
//             <h2 className="font-semibold">{product.name}</h2>
//             <p>₹{product.price}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



