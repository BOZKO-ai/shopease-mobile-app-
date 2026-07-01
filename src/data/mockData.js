export const CATEGORIES = [
  {
    "id": "all",
    "name": "All",
    "icon": "grid"
  },
  {
    "id": "electronics",
    "name": "Electronics",
    "icon": "hardware-chip"
  },
  {
    "id": "fashion",
    "name": "Fashion",
    "icon": "shirt"
  },
  {
    "id": "beauty",
    "name": "Beauty",
    "icon": "sparkles"
  },
  {
    "id": "sports",
    "name": "Sports",
    "icon": "football"
  },
  {
    "id": "home",
    "name": "Home",
    "icon": "home"
  },
  {
    "id": "accessories",
    "name": "Accessories",
    "icon": "wallet"
  }
];

export const COUPONS = [
  {
    "code": "EASE20",
    "discountType": "percentage",
    "value": 20,
    "minSpend": 50
  },
  {
    "code": "WELCOME10",
    "discountType": "percentage",
    "value": 10,
    "minSpend": 0
  },
  {
    "code": "SAVEFIVE",
    "discountType": "fixed",
    "value": 5,
    "minSpend": 30
  }
];

export const BANNERS = [
  {
    "id": "b1",
    "title": "Summer Fashion Splash",
    "subtitle": "Get up to 50% off on premium denim & shirts",
    "buttonText": "Shop Now",
    "colorStart": "#6C63FF",
    "colorEnd": "#FF6584",
    "category": "fashion"
  },
  {
    "id": "b2",
    "title": "Next-Gen Smart Gadgets",
    "subtitle": "Upgrade your audio and fitness tracker experience",
    "buttonText": "Discover",
    "colorStart": "#10B981",
    "colorEnd": "#6C63FF",
    "category": "electronics"
  },
  {
    "id": "b3",
    "title": "Transform Your Bedroom",
    "subtitle": "Experience pure luxury with Mulberry Silk sheets",
    "buttonText": "Explore Home",
    "colorStart": "#FF6584",
    "colorEnd": "#16213E",
    "category": "home"
  }
];

export const PRODUCTS = [
  {
    "id": "1",
    "name": "Wireless Noise-Cancelling Headphones",
    "brand": "SoundMax",
    "category": "Electronics",
    "price": 89.99,
    "originalPrice": 129.99,
    "discount": 31,
    "rating": 4.5,
    "reviews": 1284,
    "stock": 23,
    "images": [
      "https://picsum.photos/400/400?random=1",
      "https://picsum.photos/400/400?random=2"
    ],
    "colors": [
      "#1A1A2E",
      "#6C63FF",
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Premium wireless headphones with 30-hour battery life, active noise cancellation, and rich stereo sound. Features soft memory foam earcups and collapsible headband design.",
    "isFeatured": true,
    "isFlashSale": true
  },
  {
    "id": "2",
    "name": "Wireless Noise-Cancelling Headphones Pro",
    "brand": "SoundMax",
    "category": "Electronics",
    "price": 121.49,
    "originalPrice": 175.49,
    "discount": 31,
    "rating": 4.6,
    "reviews": 514,
    "stock": 18,
    "images": [
      "https://picsum.photos/400/400?random=3",
      "https://picsum.photos/400/400?random=4"
    ],
    "colors": [
      "#1A1A2E",
      "#6C63FF",
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Next-generation Pro model offering upgraded wireless headphones with 30-hour battery life, active noise cancellation, and rich stereo sound. Features soft memory foam earcups and collapsible headband design. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "3",
    "name": "Smart Fitness Tracker Band 6",
    "brand": "FitTech",
    "category": "Electronics",
    "price": 49.99,
    "originalPrice": 79.99,
    "discount": 37,
    "rating": 4.3,
    "reviews": 215,
    "stock": 45,
    "images": [
      "https://picsum.photos/400/400?random=4",
      "https://picsum.photos/400/400?random=5"
    ],
    "colors": [
      "#000000",
      "#10B981",
      "#FF6584"
    ],
    "sizes": [],
    "description": "Track daily steps, active minutes, sleep quality, and heart rate with this waterproof smartband. Long-lasting battery holds up to 14 days on a single charge.",
    "isFeatured": true,
    "isFlashSale": true
  },
  {
    "id": "4",
    "name": "Smart Fitness Tracker Band 6 Pro",
    "brand": "FitTech",
    "category": "Electronics",
    "price": 67.49,
    "originalPrice": 107.99,
    "discount": 37,
    "rating": 4.4,
    "reviews": 86,
    "stock": 40,
    "images": [
      "https://picsum.photos/400/400?random=6",
      "https://picsum.photos/400/400?random=7"
    ],
    "colors": [
      "#000000",
      "#10B981",
      "#FF6584"
    ],
    "sizes": [],
    "description": "Track daily steps, active minutes, sleep quality, and heart rate with this waterproof smartband. Long-lasting battery holds up to 14 days on a single charge. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "5",
    "name": "Portable Bluetooth Speaker",
    "brand": "BoomBox",
    "category": "Electronics",
    "price": 39.99,
    "originalPrice": 59.99,
    "discount": 33,
    "rating": 4.6,
    "reviews": 412,
    "stock": 18,
    "images": [
      "https://picsum.photos/400/400?random=7",
      "https://picsum.photos/400/400?random=8"
    ],
    "colors": [
      "#EF4444",
      "#3B82F6",
      "#000000"
    ],
    "sizes": [],
    "description": "Waterproof portable speaker with heavy bass and crystal clear highs. Perfect for pool parties, camping, and outdoor excursions.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "6",
    "name": "Portable Bluetooth Speaker Pro",
    "brand": "BoomBox",
    "category": "Electronics",
    "price": 53.99,
    "originalPrice": 80.99,
    "discount": 33,
    "rating": 4.7,
    "reviews": 165,
    "stock": 13,
    "images": [
      "https://picsum.photos/400/400?random=9",
      "https://picsum.photos/400/400?random=10"
    ],
    "colors": [
      "#EF4444",
      "#3B82F6",
      "#000000"
    ],
    "sizes": [],
    "description": "Waterproof portable speaker with heavy bass and crystal clear highs. Perfect for pool parties, camping, and outdoor excursions. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "7",
    "name": "Ultra HD Action Camera 4K",
    "brand": "GoWild",
    "category": "Electronics",
    "price": 119.99,
    "originalPrice": 149.99,
    "discount": 20,
    "rating": 4.4,
    "reviews": 156,
    "stock": 12,
    "images": [
      "https://picsum.photos/400/400?random=10",
      "https://picsum.photos/400/400?random=11"
    ],
    "colors": [
      "#000000",
      "#6B7280"
    ],
    "sizes": [],
    "description": "Capture your adventures in stunning 4K resolution. Waterproof casing and advanced electronic image stabilization ensure smooth footages.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "8",
    "name": "Ultra HD Action Camera 4K Pro",
    "brand": "GoWild",
    "category": "Electronics",
    "price": 161.99,
    "originalPrice": 202.49,
    "discount": 20,
    "rating": 4.5,
    "reviews": 62,
    "stock": 7,
    "images": [
      "https://picsum.photos/400/400?random=12",
      "https://picsum.photos/400/400?random=13"
    ],
    "colors": [
      "#000000",
      "#6B7280"
    ],
    "sizes": [],
    "description": "Capture your adventures in stunning 4K resolution. Waterproof casing and advanced electronic image stabilization ensure smooth footages. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "9",
    "name": "Ergonomic Laptop Stand",
    "brand": "DeskFit",
    "category": "Electronics",
    "price": 24.99,
    "originalPrice": 34.99,
    "discount": 28,
    "rating": 4.7,
    "reviews": 520,
    "stock": 60,
    "images": [
      "https://picsum.photos/400/400?random=13",
      "https://picsum.photos/400/400?random=14"
    ],
    "colors": [
      "#E5E7EB",
      "#1F2937"
    ],
    "sizes": [],
    "description": "Adjustable aluminum riser designed to elevate your laptop screen to eye level, improving posture and cooling efficiency.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "10",
    "name": "Ergonomic Laptop Stand Pro",
    "brand": "DeskFit",
    "category": "Electronics",
    "price": 33.74,
    "originalPrice": 47.24,
    "discount": 28,
    "rating": 4.8,
    "reviews": 208,
    "stock": 55,
    "images": [
      "https://picsum.photos/400/400?random=15",
      "https://picsum.photos/400/400?random=16"
    ],
    "colors": [
      "#E5E7EB",
      "#1F2937"
    ],
    "sizes": [],
    "description": "Adjustable aluminum riser designed to elevate your laptop screen to eye level, improving posture and cooling efficiency. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "11",
    "name": "High-Capacity Power Bank 20k",
    "brand": "ChargeUp",
    "category": "Electronics",
    "price": 29.99,
    "originalPrice": 39.99,
    "discount": 25,
    "rating": 4.5,
    "reviews": 890,
    "stock": 34,
    "images": [
      "https://picsum.photos/400/400?random=16",
      "https://picsum.photos/400/400?random=17"
    ],
    "colors": [
      "#000000",
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Never run out of power. Dual USB ports let you charge two smartphones simultaneously at maximum speed.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "12",
    "name": "High-Capacity Power Bank 20k Pro",
    "brand": "ChargeUp",
    "category": "Electronics",
    "price": 40.49,
    "originalPrice": 53.99,
    "discount": 25,
    "rating": 4.6,
    "reviews": 356,
    "stock": 29,
    "images": [
      "https://picsum.photos/400/400?random=18",
      "https://picsum.photos/400/400?random=19"
    ],
    "colors": [
      "#000000",
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Never run out of power. Dual USB ports let you charge two smartphones simultaneously at maximum speed. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "13",
    "name": "Fast Wireless Charger Stand",
    "brand": "PowerLink",
    "category": "Electronics",
    "price": 19.99,
    "originalPrice": 29.99,
    "discount": 33,
    "rating": 4.2,
    "reviews": 304,
    "stock": 50,
    "images": [
      "https://picsum.photos/400/400?random=19",
      "https://picsum.photos/400/400?random=20"
    ],
    "colors": [
      "#1E293B",
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Qi-certified wireless charging stand with intelligent temperature control. Charges in both vertical and horizontal alignments.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "14",
    "name": "Fast Wireless Charger Stand Pro",
    "brand": "PowerLink",
    "category": "Electronics",
    "price": 26.99,
    "originalPrice": 40.49,
    "discount": 33,
    "rating": 4.3,
    "reviews": 122,
    "stock": 45,
    "images": [
      "https://picsum.photos/400/400?random=21",
      "https://picsum.photos/400/400?random=22"
    ],
    "colors": [
      "#1E293B",
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Qi-certified wireless charging stand with intelligent temperature control. Charges in both vertical and horizontal alignments. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "15",
    "name": "RGB Wireless Gaming Mouse",
    "brand": "AeroGame",
    "category": "Electronics",
    "price": 59.99,
    "originalPrice": 79.99,
    "discount": 25,
    "rating": 4.6,
    "reviews": 182,
    "stock": 15,
    "images": [
      "https://picsum.photos/400/400?random=22",
      "https://picsum.photos/400/400?random=23"
    ],
    "colors": [
      "#000000",
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Ultra-lightweight gaming mouse featuring high precision tracking sensor, dynamic RGB backlighting, and programmable macro buttons.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "16",
    "name": "RGB Wireless Gaming Mouse Pro",
    "brand": "AeroGame",
    "category": "Electronics",
    "price": 80.99,
    "originalPrice": 107.99,
    "discount": 25,
    "rating": 4.7,
    "reviews": 73,
    "stock": 10,
    "images": [
      "https://picsum.photos/400/400?random=24",
      "https://picsum.photos/400/400?random=25"
    ],
    "colors": [
      "#000000",
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Ultra-lightweight gaming mouse featuring high precision tracking sensor, dynamic RGB backlighting, and programmable macro buttons. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "17",
    "name": "Mechanical Tenkeyless Keyboard",
    "brand": "KeyClick",
    "category": "Electronics",
    "price": 79.99,
    "originalPrice": 99.99,
    "discount": 20,
    "rating": 4.8,
    "reviews": 226,
    "stock": 8,
    "images": [
      "https://picsum.photos/400/400?random=25",
      "https://picsum.photos/400/400?random=26"
    ],
    "colors": [
      "#1F2937",
      "#F3F4F6"
    ],
    "sizes": [],
    "description": "Compact mechanical keyboard with blue clicky switches, durable double-shot keycaps, and customizable white backlight.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "18",
    "name": "Mechanical Tenkeyless Keyboard Pro",
    "brand": "KeyClick",
    "category": "Electronics",
    "price": 107.99,
    "originalPrice": 134.99,
    "discount": 20,
    "rating": 4.9,
    "reviews": 90,
    "stock": 3,
    "images": [
      "https://picsum.photos/400/400?random=27",
      "https://picsum.photos/400/400?random=28"
    ],
    "colors": [
      "#1F2937",
      "#F3F4F6"
    ],
    "sizes": [],
    "description": "Compact mechanical keyboard with blue clicky switches, durable double-shot keycaps, and customizable white backlight. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "19",
    "name": "Slim Fit Denim Jacket",
    "brand": "UrbanDenim",
    "category": "Fashion",
    "price": 55,
    "originalPrice": 80,
    "discount": 31,
    "rating": 4.5,
    "reviews": 153,
    "stock": 14,
    "images": [
      "https://picsum.photos/400/400?random=28",
      "https://picsum.photos/400/400?random=29"
    ],
    "colors": [
      "#4682B4",
      "#1A1A2E"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "A classic, durable jean jacket made from premium cotton. Tailored for a modern slim fit with classic chest button pockets.",
    "isFeatured": true,
    "isFlashSale": true
  },
  {
    "id": "20",
    "name": "Slim Fit Denim Jacket Pro",
    "brand": "UrbanDenim",
    "category": "Fashion",
    "price": 74.25,
    "originalPrice": 108,
    "discount": 31,
    "rating": 4.6,
    "reviews": 61,
    "stock": 9,
    "images": [
      "https://picsum.photos/400/400?random=30",
      "https://picsum.photos/400/400?random=31"
    ],
    "colors": [
      "#4682B4",
      "#1A1A2E"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "A classic, durable jean jacket made from premium cotton. Tailored for a modern slim fit with classic chest button pockets. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "21",
    "name": "Minimalist Leather Watch",
    "brand": "Horology",
    "category": "Fashion",
    "price": 89.5,
    "originalPrice": 120,
    "discount": 25,
    "rating": 4.6,
    "reviews": 94,
    "stock": 11,
    "images": [
      "https://picsum.photos/400/400?random=31",
      "https://picsum.photos/400/400?random=32"
    ],
    "colors": [
      "#000000",
      "#8B5A2B",
      "#A52A2A"
    ],
    "sizes": [
      "40mm",
      "44mm"
    ],
    "description": "Sleek design timepiece with genuine leather bands, scratch-resistant face, and splashproof structure.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "22",
    "name": "Minimalist Leather Watch Pro",
    "brand": "Horology",
    "category": "Fashion",
    "price": 120.83,
    "originalPrice": 162,
    "discount": 25,
    "rating": 4.7,
    "reviews": 38,
    "stock": 6,
    "images": [
      "https://picsum.photos/400/400?random=33",
      "https://picsum.photos/400/400?random=34"
    ],
    "colors": [
      "#000000",
      "#8B5A2B",
      "#A52A2A"
    ],
    "sizes": [
      "40mm",
      "44mm"
    ],
    "description": "Sleek design timepiece with genuine leather bands, scratch-resistant face, and splashproof structure. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "23",
    "name": "Unisex Knit Pullover Hoodie",
    "brand": "ComfyWear",
    "category": "Fashion",
    "price": 34.99,
    "originalPrice": 49.99,
    "discount": 30,
    "rating": 4.4,
    "reviews": 284,
    "stock": 40,
    "images": [
      "https://picsum.photos/400/400?random=34",
      "https://picsum.photos/400/400?random=35"
    ],
    "colors": [
      "#6B7280",
      "#1F2937",
      "#D1D5DB"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Ultra-soft fleece hoodie with kangaroo pocket and adjustable drawstring. Perfect for casual wear and daily lounging.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "24",
    "name": "Unisex Knit Pullover Hoodie Pro",
    "brand": "ComfyWear",
    "category": "Fashion",
    "price": 47.24,
    "originalPrice": 67.49,
    "discount": 30,
    "rating": 4.5,
    "reviews": 114,
    "stock": 35,
    "images": [
      "https://picsum.photos/400/400?random=36",
      "https://picsum.photos/400/400?random=37"
    ],
    "colors": [
      "#6B7280",
      "#1F2937",
      "#D1D5DB"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Ultra-soft fleece hoodie with kangaroo pocket and adjustable drawstring. Perfect for casual wear and daily lounging. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "25",
    "name": "Classic Leather Chelsea Boots",
    "brand": "CobblerCo",
    "category": "Fashion",
    "price": 120,
    "originalPrice": 160,
    "discount": 25,
    "rating": 4.7,
    "reviews": 78,
    "stock": 6,
    "images": [
      "https://picsum.photos/400/400?random=37",
      "https://picsum.photos/400/400?random=38"
    ],
    "colors": [
      "#8B5A2B",
      "#000000"
    ],
    "sizes": [
      "8",
      "9",
      "10",
      "11"
    ],
    "description": "Crafted from premium full-grain leather, these boots feature flexible elastic side panels and durable crepe rubber soles.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "26",
    "name": "Classic Leather Chelsea Boots Pro",
    "brand": "CobblerCo",
    "category": "Fashion",
    "price": 162,
    "originalPrice": 216,
    "discount": 25,
    "rating": 4.8,
    "reviews": 31,
    "stock": 2,
    "images": [
      "https://picsum.photos/400/400?random=39",
      "https://picsum.photos/400/400?random=40"
    ],
    "colors": [
      "#8B5A2B",
      "#000000"
    ],
    "sizes": [
      "8",
      "9",
      "10",
      "11"
    ],
    "description": "Crafted from premium full-grain leather, these boots feature flexible elastic side panels and durable crepe rubber soles. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "27",
    "name": "Retro Round Sunglasses",
    "brand": "SunBlock",
    "category": "Fashion",
    "price": 24.99,
    "originalPrice": 39.99,
    "discount": 37,
    "rating": 4.3,
    "reviews": 215,
    "stock": 60,
    "images": [
      "https://picsum.photos/400/400?random=40",
      "https://picsum.photos/400/400?random=41"
    ],
    "colors": [
      "#D1D5DB",
      "#FBBF24",
      "#000000"
    ],
    "sizes": [],
    "description": "Timeless round frames equipped with polarized UV400 protective lenses to eliminate glare and shield eyes.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "28",
    "name": "Retro Round Sunglasses Pro",
    "brand": "SunBlock",
    "category": "Fashion",
    "price": 33.74,
    "originalPrice": 53.99,
    "discount": 37,
    "rating": 4.4,
    "reviews": 86,
    "stock": 55,
    "images": [
      "https://picsum.photos/400/400?random=42",
      "https://picsum.photos/400/400?random=43"
    ],
    "colors": [
      "#D1D5DB",
      "#FBBF24",
      "#000000"
    ],
    "sizes": [],
    "description": "Timeless round frames equipped with polarized UV400 protective lenses to eliminate glare and shield eyes. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "29",
    "name": "Water-Resistant Commuter Backpack",
    "brand": "PackShield",
    "category": "Fashion",
    "price": 45,
    "originalPrice": 65,
    "discount": 30,
    "rating": 4.5,
    "reviews": 304,
    "stock": 22,
    "images": [
      "https://picsum.photos/400/400?random=43",
      "https://picsum.photos/400/400?random=44"
    ],
    "colors": [
      "#1F2937",
      "#065F46"
    ],
    "sizes": [],
    "description": "Compact daily laptop backpack with padded compartment and multiple accessory organization slots.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "30",
    "name": "Water-Resistant Commuter Backpack Pro",
    "brand": "PackShield",
    "category": "Fashion",
    "price": 60.75,
    "originalPrice": 87.75,
    "discount": 30,
    "rating": 4.6,
    "reviews": 122,
    "stock": 17,
    "images": [
      "https://picsum.photos/400/400?random=45",
      "https://picsum.photos/400/400?random=46"
    ],
    "colors": [
      "#1F2937",
      "#065F46"
    ],
    "sizes": [],
    "description": "Compact daily laptop backpack with padded compartment and multiple accessory organization slots. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "31",
    "name": "Athletic Running Sneakers",
    "brand": "Aero",
    "category": "Fashion",
    "price": 75,
    "originalPrice": 110,
    "discount": 31,
    "rating": 4.6,
    "reviews": 198,
    "stock": 16,
    "images": [
      "https://picsum.photos/400/400?random=46",
      "https://picsum.photos/400/400?random=47"
    ],
    "colors": [
      "#FF6584",
      "#6C63FF"
    ],
    "sizes": [
      "8",
      "9",
      "10",
      "11"
    ],
    "description": "Engineered mesh sneakers offering breathable comfort and reactive midsole cushion for road runs.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "32",
    "name": "Athletic Running Sneakers Pro",
    "brand": "Aero",
    "category": "Fashion",
    "price": 101.25,
    "originalPrice": 148.5,
    "discount": 31,
    "rating": 4.7,
    "reviews": 79,
    "stock": 11,
    "images": [
      "https://picsum.photos/400/400?random=48",
      "https://picsum.photos/400/400?random=49"
    ],
    "colors": [
      "#FF6584",
      "#6C63FF"
    ],
    "sizes": [
      "8",
      "9",
      "10",
      "11"
    ],
    "description": "Engineered mesh sneakers offering breathable comfort and reactive midsole cushion for road runs. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "33",
    "name": "Comfy Linen Casual Pants",
    "brand": "BreezeLine",
    "category": "Fashion",
    "price": 39.99,
    "originalPrice": 49.99,
    "discount": 20,
    "rating": 4.2,
    "reviews": 112,
    "stock": 28,
    "images": [
      "https://picsum.photos/400/400?random=49",
      "https://picsum.photos/400/400?random=50"
    ],
    "colors": [
      "#F5F5DC",
      "#708090"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "description": "Lightweight linen-blend pants featuring elastic waistband and drawstring cords for total summer comfort.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "34",
    "name": "Comfy Linen Casual Pants Pro",
    "brand": "BreezeLine",
    "category": "Fashion",
    "price": 53.99,
    "originalPrice": 67.49,
    "discount": 20,
    "rating": 4.3,
    "reviews": 45,
    "stock": 23,
    "images": [
      "https://picsum.photos/400/400?random=51",
      "https://picsum.photos/400/400?random=52"
    ],
    "colors": [
      "#F5F5DC",
      "#708090"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "description": "Lightweight linen-blend pants featuring elastic waistband and drawstring cords for total summer comfort. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "35",
    "name": "Premium Wool Blend Scarf",
    "brand": "Warmth",
    "category": "Fashion",
    "price": 29.99,
    "originalPrice": 39.99,
    "discount": 25,
    "rating": 4.7,
    "reviews": 65,
    "stock": 35,
    "images": [
      "https://picsum.photos/400/400?random=52",
      "https://picsum.photos/400/400?random=53"
    ],
    "colors": [
      "#B45309",
      "#6B7280"
    ],
    "sizes": [],
    "description": "Wrap yourself in soft warmth. Crafted from merino wool blends with simple fringe details.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "36",
    "name": "Premium Wool Blend Scarf Pro",
    "brand": "Warmth",
    "category": "Fashion",
    "price": 40.49,
    "originalPrice": 53.99,
    "discount": 25,
    "rating": 4.8,
    "reviews": 26,
    "stock": 30,
    "images": [
      "https://picsum.photos/400/400?random=54",
      "https://picsum.photos/400/400?random=55"
    ],
    "colors": [
      "#B45309",
      "#6B7280"
    ],
    "sizes": [],
    "description": "Wrap yourself in soft warmth. Crafted from merino wool blends with simple fringe details. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "37",
    "name": "Hydrating Face Serum Vitamin C",
    "brand": "GlowOrganics",
    "category": "Beauty",
    "price": 24.5,
    "originalPrice": 35,
    "discount": 30,
    "rating": 4.4,
    "reviews": 312,
    "stock": 50,
    "images": [
      "https://picsum.photos/400/400?random=55",
      "https://picsum.photos/400/400?random=56"
    ],
    "colors": [],
    "sizes": [
      "30ml",
      "50ml"
    ],
    "description": "Brighten and revitalize tired skin. Infused with 15% Vitamin C, Hyaluronic Acid, and herbal extracts.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "38",
    "name": "Hydrating Face Serum Vitamin C Pro",
    "brand": "GlowOrganics",
    "category": "Beauty",
    "price": 33.08,
    "originalPrice": 47.25,
    "discount": 30,
    "rating": 4.5,
    "reviews": 125,
    "stock": 45,
    "images": [
      "https://picsum.photos/400/400?random=57",
      "https://picsum.photos/400/400?random=58"
    ],
    "colors": [],
    "sizes": [
      "30ml",
      "50ml"
    ],
    "description": "Brighten and revitalize tired skin. Infused with 15% Vitamin C, Hyaluronic Acid, and herbal extracts. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "39",
    "name": "Clay Deep Detox Mask",
    "brand": "GlowOrganics",
    "category": "Beauty",
    "price": 18,
    "originalPrice": 25,
    "discount": 28,
    "rating": 4.3,
    "reviews": 145,
    "stock": 40,
    "images": [
      "https://picsum.photos/400/400?random=58",
      "https://picsum.photos/400/400?random=59"
    ],
    "colors": [],
    "sizes": [
      "100g"
    ],
    "description": "Draw out toxins and clean pores with French bentonite clay and clarifying tea tree organic essential oils.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "40",
    "name": "Clay Deep Detox Mask Pro",
    "brand": "GlowOrganics",
    "category": "Beauty",
    "price": 24.3,
    "originalPrice": 33.75,
    "discount": 28,
    "rating": 4.4,
    "reviews": 58,
    "stock": 35,
    "images": [
      "https://picsum.photos/400/400?random=60",
      "https://picsum.photos/400/400?random=61"
    ],
    "colors": [],
    "sizes": [
      "100g"
    ],
    "description": "Draw out toxins and clean pores with French bentonite clay and clarifying tea tree organic essential oils. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "41",
    "name": "Ultra Hydrating Moisturizer",
    "brand": "DewSkin",
    "category": "Beauty",
    "price": 22,
    "originalPrice": 32,
    "discount": 31,
    "rating": 4.6,
    "reviews": 189,
    "stock": 33,
    "images": [
      "https://picsum.photos/400/400?random=61",
      "https://picsum.photos/400/400?random=62"
    ],
    "colors": [],
    "sizes": [
      "50ml"
    ],
    "description": "Lightweight gel-cream moisturizer providing 48 hours of locked-in hydration. Free from fragrance and parabens.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "42",
    "name": "Ultra Hydrating Moisturizer Pro",
    "brand": "DewSkin",
    "category": "Beauty",
    "price": 29.7,
    "originalPrice": 43.2,
    "discount": 31,
    "rating": 4.7,
    "reviews": 76,
    "stock": 28,
    "images": [
      "https://picsum.photos/400/400?random=63",
      "https://picsum.photos/400/400?random=64"
    ],
    "colors": [],
    "sizes": [
      "50ml"
    ],
    "description": "Lightweight gel-cream moisturizer providing 48 hours of locked-in hydration. Free from fragrance and parabens. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "43",
    "name": "Mineral Face Sunscreen SPF50",
    "brand": "SunBlock",
    "category": "Beauty",
    "price": 19.99,
    "originalPrice": 24.99,
    "discount": 20,
    "rating": 4.5,
    "reviews": 420,
    "stock": 80,
    "images": [
      "https://picsum.photos/400/400?random=64",
      "https://picsum.photos/400/400?random=65"
    ],
    "colors": [],
    "sizes": [
      "50ml",
      "100ml"
    ],
    "description": "Non-greasy mineral sunscreen formulated with zinc oxide. Leaves a clear finish without white residue.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "44",
    "name": "Mineral Face Sunscreen SPF50 Pro",
    "brand": "SunBlock",
    "category": "Beauty",
    "price": 26.99,
    "originalPrice": 33.74,
    "discount": 20,
    "rating": 4.6,
    "reviews": 168,
    "stock": 75,
    "images": [
      "https://picsum.photos/400/400?random=66",
      "https://picsum.photos/400/400?random=67"
    ],
    "colors": [],
    "sizes": [
      "50ml",
      "100ml"
    ],
    "description": "Non-greasy mineral sunscreen formulated with zinc oxide. Leaves a clear finish without white residue. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "45",
    "name": "Organic Lip Balm Pack of 3",
    "brand": "BeeGlow",
    "category": "Beauty",
    "price": 9.99,
    "originalPrice": 14.99,
    "discount": 33,
    "rating": 4.7,
    "reviews": 610,
    "stock": 120,
    "images": [
      "https://picsum.photos/400/400?random=67",
      "https://picsum.photos/400/400?random=68"
    ],
    "colors": [],
    "sizes": [],
    "description": "Soothing beeswax lip balms in peppermint, vanilla, and strawberry flavors. Keeps lips soft and moisturized.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "46",
    "name": "Organic Lip Balm Pack of 3 Pro",
    "brand": "BeeGlow",
    "category": "Beauty",
    "price": 13.49,
    "originalPrice": 20.24,
    "discount": 33,
    "rating": 4.8,
    "reviews": 244,
    "stock": 115,
    "images": [
      "https://picsum.photos/400/400?random=69",
      "https://picsum.photos/400/400?random=70"
    ],
    "colors": [],
    "sizes": [],
    "description": "Soothing beeswax lip balms in peppermint, vanilla, and strawberry flavors. Keeps lips soft and moisturized. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "47",
    "name": "Nourishing Argan Hair Oil",
    "brand": "SilkThreads",
    "category": "Beauty",
    "price": 27.5,
    "originalPrice": 35,
    "discount": 21,
    "rating": 4.8,
    "reviews": 188,
    "stock": 25,
    "images": [
      "https://picsum.photos/400/400?random=70",
      "https://picsum.photos/400/400?random=71"
    ],
    "colors": [],
    "sizes": [
      "100ml"
    ],
    "description": "Pure Moroccan argan oil designed to reduce frizz, lock in shine, and heal split ends on dry hair.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "48",
    "name": "Nourishing Argan Hair Oil Pro",
    "brand": "SilkThreads",
    "category": "Beauty",
    "price": 37.13,
    "originalPrice": 47.25,
    "discount": 21,
    "rating": 4.9,
    "reviews": 75,
    "stock": 20,
    "images": [
      "https://picsum.photos/400/400?random=72",
      "https://picsum.photos/400/400?random=73"
    ],
    "colors": [],
    "sizes": [
      "100ml"
    ],
    "description": "Pure Moroccan argan oil designed to reduce frizz, lock in shine, and heal split ends on dry hair. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "49",
    "name": "Hydrating Botanical Body Wash",
    "brand": "NatureBath",
    "category": "Beauty",
    "price": 14.99,
    "originalPrice": 19.99,
    "discount": 25,
    "rating": 4.4,
    "reviews": 205,
    "stock": 55,
    "images": [
      "https://picsum.photos/400/400?random=73",
      "https://picsum.photos/400/400?random=74"
    ],
    "colors": [],
    "sizes": [
      "500ml"
    ],
    "description": "Gentle, pH-balanced shower gel enriched with lavender extracts, chamomile oils, and aloe vera hydration.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "50",
    "name": "Hydrating Botanical Body Wash Pro",
    "brand": "NatureBath",
    "category": "Beauty",
    "price": 20.24,
    "originalPrice": 26.99,
    "discount": 25,
    "rating": 4.5,
    "reviews": 82,
    "stock": 50,
    "images": [
      "https://picsum.photos/400/400?random=75",
      "https://picsum.photos/400/400?random=76"
    ],
    "colors": [],
    "sizes": [
      "500ml"
    ],
    "description": "Gentle, pH-balanced shower gel enriched with lavender extracts, chamomile oils, and aloe vera hydration. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "51",
    "name": "Gentle Cleansing Foaming Face Wash",
    "brand": "DewSkin",
    "category": "Beauty",
    "price": 12.99,
    "originalPrice": 17.99,
    "discount": 27,
    "rating": 4.3,
    "reviews": 310,
    "stock": 45,
    "images": [
      "https://picsum.photos/400/400?random=76",
      "https://picsum.photos/400/400?random=77"
    ],
    "colors": [],
    "sizes": [
      "150ml"
    ],
    "description": "Amino-acid based foaming wash that removes makeup residue and impurities without drying out the face.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "52",
    "name": "Gentle Cleansing Foaming Face Wash Pro",
    "brand": "DewSkin",
    "category": "Beauty",
    "price": 17.54,
    "originalPrice": 24.29,
    "discount": 27,
    "rating": 4.4,
    "reviews": 124,
    "stock": 40,
    "images": [
      "https://picsum.photos/400/400?random=78",
      "https://picsum.photos/400/400?random=79"
    ],
    "colors": [],
    "sizes": [
      "150ml"
    ],
    "description": "Amino-acid based foaming wash that removes makeup residue and impurities without drying out the face. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "53",
    "name": "Rejuvenating Eye Cream Peptide",
    "brand": "DewSkin",
    "category": "Beauty",
    "price": 29.99,
    "originalPrice": 39.99,
    "discount": 25,
    "rating": 4.6,
    "reviews": 142,
    "stock": 30,
    "images": [
      "https://picsum.photos/400/400?random=79",
      "https://picsum.photos/400/400?random=80"
    ],
    "colors": [],
    "sizes": [
      "15ml"
    ],
    "description": "Rich eye cream containing peptides and caffeine to reduce dark circles, puffiness, and fine wrinkles.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "54",
    "name": "Rejuvenating Eye Cream Peptide Pro",
    "brand": "DewSkin",
    "category": "Beauty",
    "price": 40.49,
    "originalPrice": 53.99,
    "discount": 25,
    "rating": 4.7,
    "reviews": 57,
    "stock": 25,
    "images": [
      "https://picsum.photos/400/400?random=81",
      "https://picsum.photos/400/400?random=82"
    ],
    "colors": [],
    "sizes": [
      "15ml"
    ],
    "description": "Rich eye cream containing peptides and caffeine to reduce dark circles, puffiness, and fine wrinkles. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "55",
    "name": "Non-Slip Eco Yoga Mat",
    "brand": "FitStudio",
    "category": "Sports",
    "price": 34.99,
    "originalPrice": 49.99,
    "discount": 30,
    "rating": 4.7,
    "reviews": 388,
    "stock": 42,
    "images": [
      "https://picsum.photos/400/400?random=82",
      "https://picsum.photos/400/400?random=83"
    ],
    "colors": [
      "#065F46",
      "#8B5CF6",
      "#1E3A8A"
    ],
    "sizes": [
      "6mm"
    ],
    "description": "Eco-friendly TPE yoga mat with textured dual-sided grip. Hypoallergenic, lightweight, and easy to roll.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "56",
    "name": "Non-Slip Eco Yoga Mat Pro",
    "brand": "FitStudio",
    "category": "Sports",
    "price": 47.24,
    "originalPrice": 67.49,
    "discount": 30,
    "rating": 4.8,
    "reviews": 155,
    "stock": 37,
    "images": [
      "https://picsum.photos/400/400?random=84",
      "https://picsum.photos/400/400?random=85"
    ],
    "colors": [
      "#065F46",
      "#8B5CF6",
      "#1E3A8A"
    ],
    "sizes": [
      "6mm"
    ],
    "description": "Eco-friendly TPE yoga mat with textured dual-sided grip. Hypoallergenic, lightweight, and easy to roll. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "57",
    "name": "Insulated Sports Water Bottle",
    "brand": "HydroFit",
    "category": "Sports",
    "price": 19.99,
    "originalPrice": 29.99,
    "discount": 33,
    "rating": 4.8,
    "reviews": 1105,
    "stock": 90,
    "images": [
      "https://picsum.photos/400/400?random=85",
      "https://picsum.photos/400/400?random=86"
    ],
    "colors": [
      "#000000",
      "#3B82F6",
      "#FF6584"
    ],
    "sizes": [
      "24oz",
      "32oz"
    ],
    "description": "Double-walled vacuum insulated bottle keeping liquids cold for 24 hours or hot for 12 hours. Features leakproof straw lid.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "58",
    "name": "Insulated Sports Water Bottle Pro",
    "brand": "HydroFit",
    "category": "Sports",
    "price": 26.99,
    "originalPrice": 40.49,
    "discount": 33,
    "rating": 4.9,
    "reviews": 442,
    "stock": 85,
    "images": [
      "https://picsum.photos/400/400?random=87",
      "https://picsum.photos/400/400?random=88"
    ],
    "colors": [
      "#000000",
      "#3B82F6",
      "#FF6584"
    ],
    "sizes": [
      "24oz",
      "32oz"
    ],
    "description": "Double-walled vacuum insulated bottle keeping liquids cold for 24 hours or hot for 12 hours. Features leakproof straw lid. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "59",
    "name": "Adjustable Dumbbells Set",
    "brand": "FitStudio",
    "category": "Sports",
    "price": 159.99,
    "originalPrice": 199.99,
    "discount": 20,
    "rating": 4.6,
    "reviews": 88,
    "stock": 5,
    "images": [
      "https://picsum.photos/400/400?random=88",
      "https://picsum.photos/400/400?random=89"
    ],
    "colors": [
      "#000000"
    ],
    "sizes": [],
    "description": "Space-saving selector dumbbells. Rotate the dial to adjust weights from 5 lbs up to 52.5 lbs instantly.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "60",
    "name": "Adjustable Dumbbells Set Pro",
    "brand": "FitStudio",
    "category": "Sports",
    "price": 215.99,
    "originalPrice": 269.99,
    "discount": 20,
    "rating": 4.7,
    "reviews": 35,
    "stock": 2,
    "images": [
      "https://picsum.photos/400/400?random=90",
      "https://picsum.photos/400/400?random=91"
    ],
    "colors": [
      "#000000"
    ],
    "sizes": [],
    "description": "Space-saving selector dumbbells. Rotate the dial to adjust weights from 5 lbs up to 52.5 lbs instantly. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "61",
    "name": "Resistance Loop Bands Set of 5",
    "brand": "FitStudio",
    "category": "Sports",
    "price": 11.99,
    "originalPrice": 17.99,
    "discount": 33,
    "rating": 4.5,
    "reviews": 710,
    "stock": 150,
    "images": [
      "https://picsum.photos/400/400?random=91",
      "https://picsum.photos/400/400?random=92"
    ],
    "colors": [],
    "sizes": [],
    "description": "Premium natural latex bands with varying resistance levels. Includes compact carrying pouch and guide book.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "62",
    "name": "Resistance Loop Bands Set of 5 Pro",
    "brand": "FitStudio",
    "category": "Sports",
    "price": 16.19,
    "originalPrice": 24.29,
    "discount": 33,
    "rating": 4.6,
    "reviews": 284,
    "stock": 145,
    "images": [
      "https://picsum.photos/400/400?random=93",
      "https://picsum.photos/400/400?random=94"
    ],
    "colors": [],
    "sizes": [],
    "description": "Next-generation Pro model offering upgraded natural latex bands with varying resistance levels. Includes compact carrying pouch and guide book. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "63",
    "name": "Speed Jump Rope for Fitness",
    "brand": "HydroFit",
    "category": "Sports",
    "price": 14.5,
    "originalPrice": 19.99,
    "discount": 27,
    "rating": 4.3,
    "reviews": 224,
    "stock": 75,
    "images": [
      "https://picsum.photos/400/400?random=94",
      "https://picsum.photos/400/400?random=95"
    ],
    "colors": [
      "#000000",
      "#EF4444"
    ],
    "sizes": [],
    "description": "Tangle-free jump rope with smooth ball bearings and steel cables. Adjustable length for adults and kids.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "64",
    "name": "Speed Jump Rope for Fitness Pro",
    "brand": "HydroFit",
    "category": "Sports",
    "price": 19.58,
    "originalPrice": 26.99,
    "discount": 27,
    "rating": 4.4,
    "reviews": 90,
    "stock": 70,
    "images": [
      "https://picsum.photos/400/400?random=96",
      "https://picsum.photos/400/400?random=97"
    ],
    "colors": [
      "#000000",
      "#EF4444"
    ],
    "sizes": [],
    "description": "Tangle-free jump rope with smooth ball bearings and steel cables. Adjustable length for adults and kids. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "65",
    "name": "Breathable Weightlifting Gloves",
    "brand": "FitStudio",
    "category": "Sports",
    "price": 15.99,
    "originalPrice": 22.99,
    "discount": 30,
    "rating": 4.4,
    "reviews": 165,
    "stock": 65,
    "images": [
      "https://picsum.photos/400/400?random=97",
      "https://picsum.photos/400/400?random=98"
    ],
    "colors": [
      "#000000",
      "#6B7280"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "description": "Gloves with integrated wrist support wraps and silicone gel palm paddings for blister protection and firm grips.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "66",
    "name": "Breathable Weightlifting Gloves Pro",
    "brand": "FitStudio",
    "category": "Sports",
    "price": 21.59,
    "originalPrice": 31.04,
    "discount": 30,
    "rating": 4.5,
    "reviews": 66,
    "stock": 60,
    "images": [
      "https://picsum.photos/400/400?random=99",
      "https://picsum.photos/400/400?random=100"
    ],
    "colors": [
      "#000000",
      "#6B7280"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "description": "Gloves with integrated wrist support wraps and silicone gel palm paddings for blister protection and firm grips. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "67",
    "name": "Waterproof Camping Tent 3P",
    "brand": "TrailBlaze",
    "category": "Sports",
    "price": 115,
    "originalPrice": 150,
    "discount": 23,
    "rating": 4.7,
    "reviews": 57,
    "stock": 10,
    "images": [
      "https://picsum.photos/400/400?random=100",
      "https://picsum.photos/400/400?random=101"
    ],
    "colors": [
      "#10B981"
    ],
    "sizes": [],
    "description": "Weatherproof dome tent fitting up to 3 people. Set up in 10 minutes with lightweight fiberglass poles.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "68",
    "name": "Waterproof Camping Tent 3P Pro",
    "brand": "TrailBlaze",
    "category": "Sports",
    "price": 155.25,
    "originalPrice": 202.5,
    "discount": 23,
    "rating": 4.8,
    "reviews": 23,
    "stock": 5,
    "images": [
      "https://picsum.photos/400/400?random=102",
      "https://picsum.photos/400/400?random=103"
    ],
    "colors": [
      "#10B981"
    ],
    "sizes": [],
    "description": "Weatherproof dome tent fitting up to 3 people. Set up in 10 minutes with lightweight fiberglass poles. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "69",
    "name": "Outdoor Trail Hiking Backpack",
    "brand": "TrailBlaze",
    "category": "Sports",
    "price": 69.99,
    "originalPrice": 89.99,
    "discount": 22,
    "rating": 4.6,
    "reviews": 118,
    "stock": 15,
    "images": [
      "https://picsum.photos/400/400?random=103",
      "https://picsum.photos/400/400?random=104"
    ],
    "colors": [
      "#1E3A8A",
      "#065F46"
    ],
    "sizes": [
      "45L"
    ],
    "description": "Heavy duty hiking pack with rain cover, ergonomic lumbar padding, and attachment loops for sleeping bags.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "70",
    "name": "Outdoor Trail Hiking Backpack Pro",
    "brand": "TrailBlaze",
    "category": "Sports",
    "price": 94.49,
    "originalPrice": 121.49,
    "discount": 22,
    "rating": 4.7,
    "reviews": 47,
    "stock": 10,
    "images": [
      "https://picsum.photos/400/400?random=105",
      "https://picsum.photos/400/400?random=106"
    ],
    "colors": [
      "#1E3A8A",
      "#065F46"
    ],
    "sizes": [
      "45L"
    ],
    "description": "Heavy duty hiking pack with rain cover, ergonomic lumbar padding, and attachment loops for sleeping bags. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "71",
    "name": "Premium Leather Soccer Ball",
    "brand": "ProLeague",
    "category": "Sports",
    "price": 24.99,
    "originalPrice": 34.99,
    "discount": 28,
    "rating": 4.5,
    "reviews": 142,
    "stock": 35,
    "images": [
      "https://picsum.photos/400/400?random=106",
      "https://picsum.photos/400/400?random=107"
    ],
    "colors": [],
    "sizes": [
      "Size 5"
    ],
    "description": "Official match size soccer ball with textured synthetic leather cover and butyl bladder for maximum air retention.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "72",
    "name": "Premium Leather Soccer Ball Pro",
    "brand": "ProLeague",
    "category": "Sports",
    "price": 33.74,
    "originalPrice": 47.24,
    "discount": 28,
    "rating": 4.6,
    "reviews": 57,
    "stock": 30,
    "images": [
      "https://picsum.photos/400/400?random=108",
      "https://picsum.photos/400/400?random=109"
    ],
    "colors": [],
    "sizes": [
      "Size 5"
    ],
    "description": "Official match size soccer ball with textured synthetic leather cover and butyl bladder for maximum air retention. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "73",
    "name": "Premium Mulberry Silk Sheets Set",
    "brand": "LoomThread",
    "category": "Home",
    "price": 159,
    "originalPrice": 199,
    "discount": 20,
    "rating": 4.7,
    "reviews": 64,
    "stock": 8,
    "images": [
      "https://picsum.photos/400/400?random=109",
      "https://picsum.photos/400/400?random=110"
    ],
    "colors": [
      "#F5F5DC",
      "#708090",
      "#FFC0CB"
    ],
    "sizes": [
      "Queen",
      "King"
    ],
    "description": "Luxury hypoallergenic sheets crafted from 100% pure Mulberry silk. Soft, smooth, and temperature regulating.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "74",
    "name": "Premium Mulberry Silk Sheets Set Pro",
    "brand": "LoomThread",
    "category": "Home",
    "price": 214.65,
    "originalPrice": 268.65,
    "discount": 20,
    "rating": 4.8,
    "reviews": 26,
    "stock": 3,
    "images": [
      "https://picsum.photos/400/400?random=111",
      "https://picsum.photos/400/400?random=112"
    ],
    "colors": [
      "#F5F5DC",
      "#708090",
      "#FFC0CB"
    ],
    "sizes": [
      "Queen",
      "King"
    ],
    "description": "Luxury hypoallergenic sheets crafted from 100% pure Mulberry silk. Soft, smooth, and temperature regulating. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "75",
    "name": "Portable Manual Espresso Maker",
    "brand": "NomadBrew",
    "category": "Home",
    "price": 65,
    "originalPrice": 85,
    "discount": 23,
    "rating": 4.9,
    "reviews": 76,
    "stock": 14,
    "images": [
      "https://picsum.photos/400/400?random=112",
      "https://picsum.photos/400/400?random=113"
    ],
    "colors": [
      "#1A1A2E",
      "#10B981"
    ],
    "sizes": [],
    "description": "Handheld espresso maker requiring no electric power. Simple manual pumps yield rich double shots with thick crema.",
    "isFeatured": true,
    "isFlashSale": true
  },
  {
    "id": "76",
    "name": "Portable Manual Espresso Maker Pro",
    "brand": "NomadBrew",
    "category": "Home",
    "price": 87.75,
    "originalPrice": 114.75,
    "discount": 23,
    "rating": 5,
    "reviews": 30,
    "stock": 9,
    "images": [
      "https://picsum.photos/400/400?random=114",
      "https://picsum.photos/400/400?random=115"
    ],
    "colors": [
      "#1A1A2E",
      "#10B981"
    ],
    "sizes": [],
    "description": "Handheld espresso maker requiring no electric power. Simple manual pumps yield rich double shots with thick crema. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "77",
    "name": "Smart LED Eye-Care Desk Lamp",
    "brand": "LumiTech",
    "category": "Home",
    "price": 34.99,
    "originalPrice": 49.99,
    "discount": 30,
    "rating": 4.6,
    "reviews": 124,
    "stock": 45,
    "images": [
      "https://picsum.photos/400/400?random=115",
      "https://picsum.photos/400/400?random=116"
    ],
    "colors": [
      "#FFFFFF",
      "#000000"
    ],
    "sizes": [],
    "description": "Flicker-free desk lamp with 5 color modes, 10 brightness dims, auto shutoff timer, and charging USB port.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "78",
    "name": "Smart LED Eye-Care Desk Lamp Pro",
    "brand": "LumiTech",
    "category": "Home",
    "price": 47.24,
    "originalPrice": 67.49,
    "discount": 30,
    "rating": 4.7,
    "reviews": 50,
    "stock": 40,
    "images": [
      "https://picsum.photos/400/400?random=117",
      "https://picsum.photos/400/400?random=118"
    ],
    "colors": [
      "#FFFFFF",
      "#000000"
    ],
    "sizes": [],
    "description": "Flicker-free desk lamp with 5 color modes, 10 brightness dims, auto shutoff timer, and charging USB port. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "79",
    "name": "Ergonomic Mesh Office Chair",
    "brand": "Orthofit",
    "category": "Home",
    "price": 189.99,
    "originalPrice": 249.99,
    "discount": 24,
    "rating": 4.2,
    "reviews": 92,
    "stock": 6,
    "images": [
      "https://picsum.photos/400/400?random=118",
      "https://picsum.photos/400/400?random=119"
    ],
    "colors": [
      "#000000",
      "#6B7280"
    ],
    "sizes": [],
    "description": "High back office chair with adjustable lumbar support, 3D armrests, and breathable cooling mesh backing.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "80",
    "name": "Ergonomic Mesh Office Chair Pro",
    "brand": "Orthofit",
    "category": "Home",
    "price": 256.49,
    "originalPrice": 337.49,
    "discount": 24,
    "rating": 4.3,
    "reviews": 37,
    "stock": 2,
    "images": [
      "https://picsum.photos/400/400?random=120",
      "https://picsum.photos/400/400?random=121"
    ],
    "colors": [
      "#000000",
      "#6B7280"
    ],
    "sizes": [],
    "description": "High back office chair with adjustable lumbar support, 3D armrests, and breathable cooling mesh backing. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "81",
    "name": "Ceramic Modern Coffee Mug Set",
    "brand": "ClayCraft",
    "category": "Home",
    "price": 19.99,
    "originalPrice": 29.99,
    "discount": 33,
    "rating": 4.5,
    "reviews": 302,
    "stock": 40,
    "images": [
      "https://picsum.photos/400/400?random=121",
      "https://picsum.photos/400/400?random=122"
    ],
    "colors": [],
    "sizes": [],
    "description": "Set of 4 matte ceramic mugs. Dishwasher and microwave safe, featuring comfortable loop handles.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "82",
    "name": "Ceramic Modern Coffee Mug Set Pro",
    "brand": "ClayCraft",
    "category": "Home",
    "price": 26.99,
    "originalPrice": 40.49,
    "discount": 33,
    "rating": 4.6,
    "reviews": 121,
    "stock": 35,
    "images": [
      "https://picsum.photos/400/400?random=123",
      "https://picsum.photos/400/400?random=124"
    ],
    "colors": [],
    "sizes": [],
    "description": "Set of 4 matte ceramic mugs. Dishwasher and microwave safe, featuring comfortable loop handles. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "83",
    "name": "Minimalist Ceramic Plant Pots Set",
    "brand": "ClayCraft",
    "category": "Home",
    "price": 24.5,
    "originalPrice": 35,
    "discount": 30,
    "rating": 4.6,
    "reviews": 145,
    "stock": 38,
    "images": [
      "https://picsum.photos/400/400?random=124",
      "https://picsum.photos/400/400?random=125"
    ],
    "colors": [],
    "sizes": [],
    "description": "Set of 3 round planter pots with drainage holes and bamboo saucers. Perfect for succulents and herbs.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "84",
    "name": "Minimalist Ceramic Plant Pots Set Pro",
    "brand": "ClayCraft",
    "category": "Home",
    "price": 33.08,
    "originalPrice": 47.25,
    "discount": 30,
    "rating": 4.7,
    "reviews": 58,
    "stock": 33,
    "images": [
      "https://picsum.photos/400/400?random=126",
      "https://picsum.photos/400/400?random=127"
    ],
    "colors": [],
    "sizes": [],
    "description": "Set of 3 round planter pots with drainage holes and bamboo saucers. Perfect for succulents and herbs. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "85",
    "name": "Ultrasonic Cool Mist Humidifier",
    "brand": "PureAir",
    "category": "Home",
    "price": 29.99,
    "originalPrice": 39.99,
    "discount": 25,
    "rating": 4.4,
    "reviews": 560,
    "stock": 22,
    "images": [
      "https://picsum.photos/400/400?random=127",
      "https://picsum.photos/400/400?random=128"
    ],
    "colors": [
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Whisper-quiet air humidifier with 2.5L tank. Features auto shutoff and soothing nightlight color shifts.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "86",
    "name": "Ultrasonic Cool Mist Humidifier Pro",
    "brand": "PureAir",
    "category": "Home",
    "price": 40.49,
    "originalPrice": 53.99,
    "discount": 25,
    "rating": 4.5,
    "reviews": 224,
    "stock": 17,
    "images": [
      "https://picsum.photos/400/400?random=129",
      "https://picsum.photos/400/400?random=130"
    ],
    "colors": [
      "#FFFFFF"
    ],
    "sizes": [],
    "description": "Whisper-quiet air humidifier with 2.5L tank. Features auto shutoff and soothing nightlight color shifts. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "87",
    "name": "Hand-Poured Scented Soy Candle Set",
    "brand": "AromaHome",
    "category": "Home",
    "price": 18,
    "originalPrice": 25,
    "discount": 28,
    "rating": 4.7,
    "reviews": 204,
    "stock": 60,
    "images": [
      "https://picsum.photos/400/400?random=130",
      "https://picsum.photos/400/400?random=131"
    ],
    "colors": [],
    "sizes": [],
    "description": "Set of 3 natural soy wax candles in lavender, vanilla, and eucalyptus scents. Burn time up to 40 hours each.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "88",
    "name": "Hand-Poured Scented Soy Candle Set Pro",
    "brand": "AromaHome",
    "category": "Home",
    "price": 24.3,
    "originalPrice": 33.75,
    "discount": 28,
    "rating": 4.8,
    "reviews": 82,
    "stock": 55,
    "images": [
      "https://picsum.photos/400/400?random=132",
      "https://picsum.photos/400/400?random=133"
    ],
    "colors": [],
    "sizes": [],
    "description": "Set of 3 natural soy wax candles in lavender, vanilla, and eucalyptus scents. Burn time up to 40 hours each. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "89",
    "name": "Soft Cable-Knit Throw Blanket",
    "brand": "LoomThread",
    "category": "Home",
    "price": 39.99,
    "originalPrice": 59.99,
    "discount": 33,
    "rating": 4.8,
    "reviews": 177,
    "stock": 14,
    "images": [
      "https://picsum.photos/400/400?random=133",
      "https://picsum.photos/400/400?random=134"
    ],
    "colors": [
      "#E5E7EB",
      "#D2B48C"
    ],
    "sizes": [],
    "description": "Cozy throw blanket crafted from high quality acrylic yarn. Elegant cable knit pattern accents any sofa or bed.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "90",
    "name": "Soft Cable-Knit Throw Blanket Pro",
    "brand": "LoomThread",
    "category": "Home",
    "price": 53.99,
    "originalPrice": 80.99,
    "discount": 33,
    "rating": 4.9,
    "reviews": 71,
    "stock": 9,
    "images": [
      "https://picsum.photos/400/400?random=135",
      "https://picsum.photos/400/400?random=136"
    ],
    "colors": [
      "#E5E7EB",
      "#D2B48C"
    ],
    "sizes": [],
    "description": "Cozy throw blanket crafted from high quality acrylic yarn. Elegant cable knit pattern accents any sofa or bed. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "91",
    "name": "Slim Leather Card Holder Wallet",
    "brand": "SaddleCo",
    "category": "Accessories",
    "price": 19.99,
    "originalPrice": 29.99,
    "discount": 33,
    "rating": 4.6,
    "reviews": 432,
    "stock": 80,
    "images": [
      "https://picsum.photos/400/400?random=136",
      "https://picsum.photos/400/400?random=137"
    ],
    "colors": [
      "#000000",
      "#8B5A2B"
    ],
    "sizes": [],
    "description": "Minimalist front-pocket card sleeve made of genuine leather. Features RFID-blocking lining protection.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "92",
    "name": "Slim Leather Card Holder Wallet Pro",
    "brand": "SaddleCo",
    "category": "Accessories",
    "price": 26.99,
    "originalPrice": 40.49,
    "discount": 33,
    "rating": 4.7,
    "reviews": 173,
    "stock": 75,
    "images": [
      "https://picsum.photos/400/400?random=138",
      "https://picsum.photos/400/400?random=139"
    ],
    "colors": [
      "#000000",
      "#8B5A2B"
    ],
    "sizes": [],
    "description": "Minimalist front-pocket card sleeve made of genuine leather. Features RFID-blocking lining protection. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": true
  },
  {
    "id": "93",
    "name": "Waterproof Laptop Sleeve Case",
    "brand": "PackShield",
    "category": "Accessories",
    "price": 15.99,
    "originalPrice": 24.99,
    "discount": 36,
    "rating": 4.5,
    "reviews": 310,
    "stock": 90,
    "images": [
      "https://picsum.photos/400/400?random=139",
      "https://picsum.photos/400/400?random=140"
    ],
    "colors": [
      "#6B7280",
      "#1E3A8A"
    ],
    "sizes": [
      "13-inch",
      "15-inch"
    ],
    "description": "Neoprene sleeve offering shockproof protection and soft flannel lining inside to prevent scratch damages.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "94",
    "name": "Waterproof Laptop Sleeve Case Pro",
    "brand": "PackShield",
    "category": "Accessories",
    "price": 21.59,
    "originalPrice": 33.74,
    "discount": 36,
    "rating": 4.6,
    "reviews": 124,
    "stock": 85,
    "images": [
      "https://picsum.photos/400/400?random=141",
      "https://picsum.photos/400/400?random=142"
    ],
    "colors": [
      "#6B7280",
      "#1E3A8A"
    ],
    "sizes": [
      "13-inch",
      "15-inch"
    ],
    "description": "Neoprene sleeve offering shockproof protection and soft flannel lining inside to prevent scratch damages. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "95",
    "name": "Minimalist Key Organizer Holder",
    "brand": "SaddleCo",
    "category": "Accessories",
    "price": 18,
    "originalPrice": 25,
    "discount": 28,
    "rating": 4.2,
    "reviews": 114,
    "stock": 40,
    "images": [
      "https://picsum.photos/400/400?random=142",
      "https://picsum.photos/400/400?random=143"
    ],
    "colors": [
      "#000000",
      "#D1D5DB"
    ],
    "sizes": [],
    "description": "Sleek leather key wrap fitting up to 8 keys keys comfortably. Eliminates rattling sounds and pocket punctures.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "96",
    "name": "Minimalist Key Organizer Holder Pro",
    "brand": "SaddleCo",
    "category": "Accessories",
    "price": 24.3,
    "originalPrice": 33.75,
    "discount": 28,
    "rating": 4.3,
    "reviews": 46,
    "stock": 35,
    "images": [
      "https://picsum.photos/400/400?random=144",
      "https://picsum.photos/400/400?random=145"
    ],
    "colors": [
      "#000000",
      "#D1D5DB"
    ],
    "sizes": [],
    "description": "Sleek leather key wrap fitting up to 8 keys keys comfortably. Eliminates rattling sounds and pocket punctures. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "97",
    "name": "Shockproof Matte Phone Case",
    "brand": "AeroShield",
    "category": "Accessories",
    "price": 12.99,
    "originalPrice": 19.99,
    "discount": 35,
    "rating": 4.4,
    "reviews": 654,
    "stock": 120,
    "images": [
      "https://picsum.photos/400/400?random=145",
      "https://picsum.photos/400/400?random=146"
    ],
    "colors": [
      "#000000",
      "#1E3A8A",
      "#065F46"
    ],
    "sizes": [
      "iPhone 14",
      "iPhone 15",
      "Galaxy S23"
    ],
    "description": "Mil-grade drop protected case featuring matte translucent backing and camera bezel lips protect.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "98",
    "name": "Shockproof Matte Phone Case Pro",
    "brand": "AeroShield",
    "category": "Accessories",
    "price": 17.54,
    "originalPrice": 26.99,
    "discount": 35,
    "rating": 4.5,
    "reviews": 262,
    "stock": 115,
    "images": [
      "https://picsum.photos/400/400?random=147",
      "https://picsum.photos/400/400?random=148"
    ],
    "colors": [
      "#000000",
      "#1E3A8A",
      "#065F46"
    ],
    "sizes": [
      "iPhone 14",
      "iPhone 15",
      "Galaxy S23"
    ],
    "description": "Mil-grade drop protected case featuring matte translucent backing and camera bezel lips protect. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "99",
    "name": "Windproof Travel Compact Umbrella",
    "brand": "RainShield",
    "category": "Accessories",
    "price": 21.99,
    "originalPrice": 29.99,
    "discount": 26,
    "rating": 4.3,
    "reviews": 198,
    "stock": 33,
    "images": [
      "https://picsum.photos/400/400?random=148",
      "https://picsum.photos/400/400?random=149"
    ],
    "colors": [
      "#000000",
      "#008080"
    ],
    "sizes": [],
    "description": "Small foldable umbrella built with 9 resin-reinforced fiberglass ribs and fast dry teflon fabric.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "100",
    "name": "Windproof Travel Compact Umbrella Pro",
    "brand": "RainShield",
    "category": "Accessories",
    "price": 29.69,
    "originalPrice": 40.49,
    "discount": 26,
    "rating": 4.4,
    "reviews": 79,
    "stock": 28,
    "images": [
      "https://picsum.photos/400/400?random=150",
      "https://picsum.photos/400/400?random=151"
    ],
    "colors": [
      "#000000",
      "#008080"
    ],
    "sizes": [],
    "description": "Small foldable umbrella built with 9 resin-reinforced fiberglass ribs and fast dry teflon fabric. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "101",
    "name": "Set of 4 Compression Packing Cubes",
    "brand": "PackShield",
    "category": "Accessories",
    "price": 29.99,
    "originalPrice": 39.99,
    "discount": 25,
    "rating": 4.7,
    "reviews": 284,
    "stock": 25,
    "images": [
      "https://picsum.photos/400/400?random=151",
      "https://picsum.photos/400/400?random=152"
    ],
    "colors": [
      "#6B7280",
      "#FF6584"
    ],
    "sizes": [],
    "description": "Maximize luggage space. High-density ripstop nylon cubes compress clothing, separating items cleanly.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "102",
    "name": "Set of 4 Compression Packing Cubes Pro",
    "brand": "PackShield",
    "category": "Accessories",
    "price": 40.49,
    "originalPrice": 53.99,
    "discount": 25,
    "rating": 4.8,
    "reviews": 114,
    "stock": 20,
    "images": [
      "https://picsum.photos/400/400?random=153",
      "https://picsum.photos/400/400?random=154"
    ],
    "colors": [
      "#6B7280",
      "#FF6584"
    ],
    "sizes": [],
    "description": "Maximize luggage space. High-density ripstop nylon cubes compress clothing, separating items cleanly. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "103",
    "name": "Premium Leather Luggage Tag Set",
    "brand": "SaddleCo",
    "category": "Accessories",
    "price": 9.99,
    "originalPrice": 14.99,
    "discount": 33,
    "rating": 4.5,
    "reviews": 88,
    "stock": 70,
    "images": [
      "https://picsum.photos/400/400?random=154",
      "https://picsum.photos/400/400?random=155"
    ],
    "colors": [
      "#8B5A2B",
      "#000000"
    ],
    "sizes": [],
    "description": "Set of 2 genuine leather luggage tags with privacy flaps covering contact info cards completely.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "104",
    "name": "Premium Leather Luggage Tag Set Pro",
    "brand": "SaddleCo",
    "category": "Accessories",
    "price": 13.49,
    "originalPrice": 20.24,
    "discount": 33,
    "rating": 4.6,
    "reviews": 35,
    "stock": 65,
    "images": [
      "https://picsum.photos/400/400?random=156",
      "https://picsum.photos/400/400?random=157"
    ],
    "colors": [
      "#8B5A2B",
      "#000000"
    ],
    "sizes": [],
    "description": "Set of 2 genuine leather luggage tags with privacy flaps covering contact info cards completely. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "105",
    "name": "RFID Blocking Passport Holder Wallet",
    "brand": "SaddleCo",
    "category": "Accessories",
    "price": 14.99,
    "originalPrice": 19.99,
    "discount": 25,
    "rating": 4.6,
    "reviews": 190,
    "stock": 45,
    "images": [
      "https://picsum.photos/400/400?random=157",
      "https://picsum.photos/400/400?random=158"
    ],
    "colors": [
      "#1F2937",
      "#B45309"
    ],
    "sizes": [],
    "description": "Travel wallet holding passports, boarding passes, credit cards, and cash. Slim protective design.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "106",
    "name": "RFID Blocking Passport Holder Wallet Pro",
    "brand": "SaddleCo",
    "category": "Accessories",
    "price": 20.24,
    "originalPrice": 26.99,
    "discount": 25,
    "rating": 4.7,
    "reviews": 76,
    "stock": 40,
    "images": [
      "https://picsum.photos/400/400?random=159",
      "https://picsum.photos/400/400?random=160"
    ],
    "colors": [
      "#1F2937",
      "#B45309"
    ],
    "sizes": [],
    "description": "Travel wallet holding passports, boarding passes, credit cards, and cash. Slim protective design. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  },
  {
    "id": "107",
    "name": "Waterproof Hanging Toiletries Bag",
    "brand": "PackShield",
    "category": "Accessories",
    "price": 22.5,
    "originalPrice": 29.99,
    "discount": 25,
    "rating": 4.6,
    "reviews": 164,
    "stock": 24,
    "images": [
      "https://picsum.photos/400/400?random=160",
      "https://picsum.photos/400/400?random=161"
    ],
    "colors": [
      "#000000",
      "#708090"
    ],
    "sizes": [],
    "description": "Compact travel organizer with integrated hanging hook. Multiple clear pockets isolate wet items.",
    "isFeatured": true,
    "isFlashSale": false
  },
  {
    "id": "108",
    "name": "Waterproof Hanging Toiletries Bag Pro",
    "brand": "PackShield",
    "category": "Accessories",
    "price": 30.38,
    "originalPrice": 40.49,
    "discount": 25,
    "rating": 4.7,
    "reviews": 66,
    "stock": 19,
    "images": [
      "https://picsum.photos/400/400?random=162",
      "https://picsum.photos/400/400?random=163"
    ],
    "colors": [
      "#000000",
      "#708090"
    ],
    "sizes": [],
    "description": "Compact travel organizer with integrated hanging hook. Multiple clear pockets isolate wet items. Features advanced engineering accents.",
    "isFeatured": false,
    "isFlashSale": false
  }
];
