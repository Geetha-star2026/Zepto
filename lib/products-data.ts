export type Product = {
  id: string;
  name: string;
  price: number; // in ₹
  weight: string;
  image: string; // path from /public
  category: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Amul Vanilla Cone",
    price: 35,
    weight: "1 pc",
    image: "/categories/ice-creams.jpg",
    category: "Ice Cream",
  },
  {
    id: "p2",
    name: "Lays Classic Salted",
    price: 20,
    weight: "26g",
    image: "/categories/packaged-food.jpg",
    category: "Snacks",
  },
  {
    id: "p3",
    name: "KitKat Chocolate",
    price: 30,
    weight: "37g",
    image: "/categories/packaged-food.jpg",
    category: "Chocolates",
  },
  {
    id: "p4",
    name: "Coca-Cola",
    price: 40,
    weight: "750ml",
    image: "/categories/packaged-food.jpg",
    category: "Beverages",
  },
  {
    id: "p5",
    name: "Maggi 2-Min Noodles",
    price: 14,
    weight: "70g",
    image: "/categories/packaged-food.jpg",
    category: "Snacks",
  },
  {
    id: "p6",
    name: "Amul Butter",
    price: 55,
    weight: "100g",
    image: "/categories/dairy-bread-eggs.jpg",
    category: "Dairy",
  },
  {
    id: "p7",
    name: "Kellogg's Corn Flakes",
    price: 25,
    weight: "300g",
    image: "/categories/breakfast-sauces.jpg",
    category: "Breakfast",
  },
  {
    id: "p8",
    name: "Tata Tea Gold",
    price: 45,
    weight: "250g",
    image: "/categories/tea-coffee.jpg",
    category: "Beverages",
  },
];
