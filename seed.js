const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const Cart = require("./models/Cart");

dotenv.config();

const products = [
  {
    name: "iPhone 15 Pro Max",
    description: "Apple's flagship smartphone with A17 Pro chip, titanium design, and 48MP camera system.",
    price: 1199,
    stock: 25,
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80"
    ]
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Samsung's premium phone with S Pen, 200MP camera, and Snapdragon 8 Gen 3 processor.",
    price: 1299,
    stock: 20,
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80",
      "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&q=80"
    ]
  },
  {
    name: "MacBook Pro 16-inch",
    description: "Powerful laptop with M3 Pro chip, Liquid Retina XDR display, and up to 22 hours battery life.",
    price: 2499,
    stock: 15,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&q=80"
    ]
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise cancelling headphones with exceptional sound quality and 30-hour battery.",
    price: 349,
    stock: 40,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80"
    ]
  },
  {
    name: "Apple Watch Ultra 2",
    description: "The most rugged Apple Watch with precision GPS, 36-hour battery, and titanium case.",
    price: 799,
    stock: 30,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80"
    ]
  },
  {
    name: "iPad Pro 12.9-inch",
    description: "The ultimate iPad with M2 chip, Liquid Retina XDR display, and Apple Pencil support.",
    price: 1099,
    stock: 18,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
      "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=600&q=80"
    ]
  },
  {
    name: "Dell XPS 15",
    description: "Ultra-thin laptop with Intel Core i9, OLED display, and stunning edge-to-edge design.",
    price: 1899,
    stock: 12,
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
    ]
  },
  {
    name: "AirPods Pro 2",
    description: "Active noise cancellation, Adaptive Transparency, and personalized Spatial Audio.",
    price: 249,
    stock: 50,
    images: [
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80",
      "https://images.unsplash.com/photo-1588423771073-b8903fde1c68?w=600&q=80"
    ]
  },
  {
    name: "Samsung Galaxy Watch 6",
    description: "Advanced health monitoring, sleep tracking, and a sleek rotating bezel design.",
    price: 329,
    stock: 35,
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80"
    ]
  },
  {
    name: "Sony PlayStation 5",
    description: "Next-gen gaming console with ultra-fast SSD, ray tracing, and DualSense controller.",
    price: 499,
    stock: 22,
    images: [
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&q=80",
      "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=600&q=80"
    ]
  },
  {
    name: "Canon EOS R6 Mark II",
    description: "Full-frame mirrorless camera with 24.2MP sensor, 40fps shooting, and 4K video recording.",
    price: 2499,
    stock: 10,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80"
    ]
  },
  {
    name: "Nintendo Switch OLED",
    description: "Vibrant 7-inch OLED screen, enhanced audio, and 64GB internal storage for gaming on the go.",
    price: 349,
    stock: 28,
    images: [
      "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&q=80",
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=600&q=80"
    ]
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const forceReseed = process.argv.includes("--force");
    if (forceReseed) {
      await Product.deleteMany({});
      await Cart.deleteMany({});
      console.log("Cleared existing products and carts.");
    } else {
      const count = await Product.countDocuments();
      if (count > 0) {
        console.log(`Database already has ${count} products. Skipping seed.`);
        process.exit(0);
      }
    }
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products successfully!`);
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err.message);
    process.exit(1);
  }
};

seedProducts();
