export const cakeProducts = [
  { id: 1, name: "Classic Vanilla Cake", price: 15000, image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400", category: "Birthday", popular: true },
  { id: 2, name: "Chocolate Fudge", price: 18000, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400", category: "Chocolate", popular: true },
  { id: 3, name: "Red Velvet", price: 20000, image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400", category: "Specialty", popular: false },
  { id: 4, name: "Fruit Cake", price: 22000, image: "https://images.unsplash.com/photo-1566125882500-87e10f726cdc?w=400", category: "Seasonal", popular: true },
  { id: 5, name: "Wedding Cake 3-Tier", price: 75000, image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400", category: "Wedding", popular: false },
  { id: 6, name: "Cupcakes (dozen)", price: 12000, image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400", category: "Cupcakes", popular: true },
];

export const testimonials = [
  { id: 1, name: "Amina", text: "Best cake in Kontagora! My party was a hit.", rating: 5 },
  { id: 2, name: "Musa", text: "Very professional and delicious.", rating: 5 },
];

export const stats = {
  totalOrders: 342,
  totalCustomers: 189,
  avgRating: 4.8,
  monthlySales: 450000,
};

export const recentOrders = [
  { id: "#1001", customer: "Fatima B.", amount: 15000, status: "Delivered" },
  { id: "#1002", customer: "Ibrahim K.", amount: 22000, status: "Processing" },
  { id: "#1003", customer: "Zainab A.", amount: 75000, status: "Pending" },
];