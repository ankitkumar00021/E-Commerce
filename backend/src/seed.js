import 'dotenv/config'
import { connectDB } from './config/db.js'
import { Product } from './models/Product.js'

async function run() {
  await connectDB(process.env.MONGO_URI)
  await Product.deleteMany({})
  await Product.insertMany([
    { title: 'Basic T-Shirt', price: 499, image: 'https://images.pexels.com/photos/8148577/pexels-photo-8148577.jpeg', description: 'Cotton tee', stock: 20, category: 'Clothing' },
    { title: 'Headphones', price: 1499, image: 'https://images.pexels.com/photos/610945/pexels-photo-610945.jpeg', stock: 15, category: 'Electronics'},
    { title: 'Coffee Mug', price: 249, image: 'https://images.pexels.com/photos/2228889/pexels-photo-2228889.jpeg', description: '350ml', stock: 30, category: 'Home' },
     { title: 'Sports Shoes', price: 1999, image: 'https://images.pexels.com/photos/1192043/pexels-photo-1192043.jpeg', description: 'Comfortable running shoes', stock: 25, category: 'Footwear' },
  { title: 'Smart Watch', price: 1999, image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg', description: 'Tracks heart rate and steps', stock: 10, category: 'Electronics' },
  {
    title: "Leather Jacket", price: 1799, image: "https://images.pexels.com/photos/1839564/pexels-photo-1839564.jpeg", description: "Stylish black leather jacket with soft inner lining.",stock: 10, category: "Clothing" },
     {
    title: "Laptop Backpack",
    price: 1899,
    image: "https://images.pexels.com/photos/3178938/pexels-photo-3178938.jpeg",
    description: "Durable waterproof laptop backpack with multiple compartments.",
    stock: 40,
    category: "Accessories"
  },
  {
    title: "Houseplant Pot",
    price: 399,
    image: "https://images.pexels.com/photos/4503265/pexels-photo-4503265.jpeg",
    description: "Decorative indoor plant with ceramic pot to enhance your room ambiance.",
    stock: 20,
    category: "Home Decor"
  },
  ])
  console.log('Seeded products')
  process.exit(0)
}

run().catch((e) => { console.error(e); process.exit(1) })


