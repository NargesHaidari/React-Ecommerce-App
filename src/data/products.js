// categories products
import clothes from '../assets/categories/clothes.png'
import categoriesShoes from '../assets/categories/shoes.png'
import electronics from '../assets/categories/electronics.png'
import home from '../assets/categories/home.png'

// clothing
import oneClothing from '../assets/clothing/1.png'
import twoClothing from '../assets/clothing/2.png'
import threeClothing from '../assets/clothing/3.png'
import fourClothing from '../assets/clothing/4.png'
import fiveClothing from '../assets/clothing/5.png'
import sixClothing from '../assets/clothing/6.png'
import sevenClothing from '../assets/clothing/7.png'
import eightClothing from '../assets/clothing/8.png'

// electronics
import oneElectronics from "../assets/electronics/1.png"
import twoElectronics from "../assets/electronics/2.jpg"
import threeElectronics from "../assets/electronics/3.png"
import fourElectronics from "../assets/electronics/4.png"
import fiveElectronics from "../assets/electronics/5.png"
import sixElectronics from "../assets/electronics/6.png"
import sevenElectronics from "../assets/electronics/7.png"
import eightElectronics from "../assets/electronics/8.png"

// featuredProducts1
import oneFeaturedProducts1 from '../assets/featured products/1.png'
import twoFeaturedProducts1 from '../assets/featured products/2.png'
import threeFeaturedProducts1 from '../assets/featured products/3.png'
import fourFeaturedProducts1 from '../assets/featured products/4.png'
import fiveFeaturedProducts1 from '../assets/featured products/5.png'
import sixFeaturedProducts1 from '../assets/featured products/6.png'

// featuredProducts2
import oneFeaturedProducts2 from '../assets/featured products/1.png'
import twoFeaturedProducts2 from '../assets/featured products/2.png'
import threeFeaturedProducts2 from '../assets/featured products/3.png'
import fourFeaturedProducts2 from '../assets/featured products/4.png'
import fiveFeaturedProducts2 from '../assets/featured products/5.png'
import sixFeaturedProducts2 from '../assets/featured products/6.png'
import sevenFeaturedProducts2 from '../assets/featured products/7.png'
import eightFeaturedProducts2 from '../assets/featured products/8.png'

// home&living
import oneHomeLiving from '../assets/home&living/1.png'
import twoHomeLiving from '../assets/home&living/2.png'
import threeHomeLiving from '../assets/home&living/3.png'
import fourHomeLiving from '../assets/home&living/4.png'
import fiveHomeLiving from '../assets/home&living/5.png'
import sixHomeLiving from '../assets/home&living/6.png'
import sevenHomeLiving from '../assets/home&living/7.png'
import eightHomeLiving from '../assets/home&living/8.png'

// shoes
import oneShoes from "../assets/shoes/1.png"
import twoShoes from "../assets/shoes/2.png"
import threeShoes from "../assets/shoes/3.png"
import fourShoes from "../assets/shoes/4.png"
import fiveShoes from "../assets/shoes/5.png"
import sixShoes from "../assets/shoes/6.png"
import sevenShoes from "../assets/shoes/7.png"
import eightShoes from "../assets/shoes/8.png"
import nineShoes from "../assets/shoes/9.jpg"
import tenShoes from "../assets/shoes/10.jpg"

// topSellers
import oneTopSellers from "../assets/top sellers/1.png"
import twoTopSellers from "../assets/top sellers/2.png"
import threeTopSellers from "../assets/top sellers/3.png"
import fourTopSellers from "../assets/top sellers/4.png"
import fiveTopSellers from "../assets/top sellers/5.png"
import sixTopSellers from "../assets/top sellers/6.png"
import sevenTopSellers from "../assets/top sellers/7.png"
import eightTopSellers from "../assets/top sellers/8.png"

// topSellers
import oneTopSellers2 from '../assets/top sellers2/1.png'
import twoTopSellers2 from '../assets/top sellers2/2.png'
import threeTopSellers2 from '../assets/top sellers2/3.png'
import fourTopSellers2 from '../assets/top sellers2/4.png'
import fiveTopSellers2 from '../assets/top sellers2/5.png'
import sixTopSellers2 from '../assets/top sellers2/6.png'
import sevenTopSellers2 from '../assets/top sellers2/7.png'
import eightTopSellers2 from '../assets/top sellers2/8.png'
import nineTopSellers2 from '../assets/top sellers2/9.png'
import tenTopSellers2 from '../assets/top sellers2/10.png'
import elevenTopSellers2 from '../assets/top sellers2/11.png'
import twelveTopSellers2 from '../assets/top sellers2/13.png'
import thirteenTopSellers2 from '../assets/top sellers2/14.png'
import fourteenTopSellers2 from '../assets/top sellers2/15.png'
import fifteenTopSellers2 from '../assets/top sellers2/16.png'


// categories
export const categoriesProducts = [
    {
        category: "Clothing",
        image: clothes,
        icon: 'fa-shirt',
        path: '/clothing',
        description: "Stylish everyday and formal wear for every season."
    },
    {
        category: "Shoes",
        image: categoriesShoes,
        icon: 'fa-person-walking',
        path: '/shoes',
        description: "Comfortable footwear for work, sport and casual outings."
    },
    {
        category: "electronics",
        image: electronics,
        icon: 'fa-headphones',
        path: '/electronics',
        description: "Smart devices and gadgets for work and entertainment."
    },
    {
        category: "Home & Living",
        image: home,
        icon: 'fa-house',
        path: '/home&living',
        description: "Decor, kitchenware and appliances to make your home cozy."
    },
];

// clothing
export const clothing = [
  {
    id: 9,
    title: "Beige Blazer",
    price: "89",
    rating: 4.8,
    image: oneClothing,
    description: "A tailored beige blazer that adds polish to office and casual looks.",
  },
  {
    id: 10,
    title: "Cream Sweater",
    price: "65",
    rating: 4.7,
    image: twoClothing,
    description: "A soft cream sweater for warmth and effortless style.",
  },
  {
    id: 11,
    title: "Black Shirt",
    price: "49",
    rating: 4.6,
    image: threeClothing,
    description: "A classic black shirt that pairs easily with any outfit.",
  },
  {
    id: 12,
    title: "Striped Top",
    price: "42",
    rating: 4.5,
    image: fourClothing,
    description: "A light striped top with a fresh, casual feel.",
  },
  {
    id: 13,
    title: "Gray Hoodie",
    price: "55",
    rating: 4.8,
    image: fiveClothing,
    description: "A cozy gray hoodie made for relaxed everyday wear.",
  },
  {
    id: 14,
    title: "Brown Sweatshirt",
    price: "59",
    rating: 4.7,
    image: sixClothing,
    description: "A comfortable brown sweatshirt in a warm, versatile shade.",
  },
  {
    id: 15,
    title: "Satin Dress",
    price: "95",
    rating: 4.9,
    image: sevenClothing,
    description: "An elegant satin dress, ideal for evenings and special occasions.",
  },
  {
    id: 16,
    title: "Classic Trench",
    price: "110",
    rating: 4.8,
    image: eightClothing,
    description: "A timeless trench coat that layers beautifully in cooler weather.",
  },
];

// electronics
export const electronic = [
  {
    id: 27,
    title: "Smartphone",
    price: 999,
    rating: 4.9,
    image: oneElectronics,
    description: "A powerful smartphone for calls, photos and daily apps.",
  },
  {
    id: 28,
    title: "Laptop",
    price: 1499,
    rating: 4.8,
    image: twoElectronics,
    description: "A capable laptop for work, study and entertainment.",
  },
  {
    id: 29,
    title: "Headphones",
    price: 249,
    rating: 4.7,
    image: threeElectronics,
    description: "Comfortable headphones with rich, immersive sound.",
  },
  {
    id: 30,
    title: "Smart Watch",
    price: 349,
    rating: 4.6,
    image: fourElectronics,
    description: "A smart watch to track activity and keep notifications on your wrist.",
  },
  {
    id: 31,
    title: "Camera",
    price: 1299,
    rating: 4.8,
    image: fiveElectronics,
    description: "A quality camera for capturing sharp, detailed moments.",
  },
  {
    id: 32,
    title: "Earbuds",
    price: 179,
    rating: 4.7,
    image: sixElectronics,
    description: "Compact earbuds for music and calls on the go.",
  },
  {
    id: 33,
    title: "Tablet",
    price: 699,
    rating: 4.8,
    image: sevenElectronics,
    description: "A portable tablet for browsing, reading and streaming.",
  },
  {
    id: 34,
    title: "Speaker",
    price: 159,
    rating: 4.6,
    image: eightElectronics,
    description: "A compact speaker that fills the room with clear sound.",
  },
];

// home&living
export const homeLiving = [
  {
    id: 35,
    title: "Flower Vase",
    price: 35,
    rating: 4.6,
    image: oneHomeLiving,
    description: "A graceful vase to brighten any corner with flowers.",
  },
  {
    id: 36,
    title: "Table Lamp",
    price: 49,
    rating: 4.9,
    image: twoHomeLiving,
    description: "A table lamp with warm light for bedside or desk.",
  },
  {
    id: 37,
    title: "Cookware Set",
    price: 129,
    rating: 4.8,
    image: threeHomeLiving,
    description: "A complete cookware set for everyday cooking.",
  },
  {
    id: 38,
    title: "Coffee Machine",
    price: 149,
    rating: 4.8,
    image: fourHomeLiving,
    description: "An easy-to-use coffee machine for fresh coffee at home.",
  },
  {
    id: 39,
    title: "Vacuum Cleaner",
    price: 199,
    rating: 4.7,
    image: fiveHomeLiving,
    description: "An efficient vacuum cleaner for floors and carpets.",
  },
  {
    id: 40,
    title: "Bedding Set",
    price: 89,
    rating: 4.7,
    image: sixHomeLiving,
    description: "A soft bedding set for restful, comfortable sleep.",
  },
  {
    id: 41,
    title: "Toaster Oven",
    price: 109,
    rating: 4.5,
    image: sevenHomeLiving,
    description: "A versatile toaster oven for toasting, baking and reheating.",
  },
  {
    id: 42,
    title: "Air Purifier",
    price: 179,
    rating: 4.6,
    image: eightHomeLiving,
    description: "An air purifier that helps keep indoor air fresh and clean.",
  },
];

// shoes
export const shoes = [
  {
    id: 17,
    title: "Classic Heels",
    price: 89,
    rating: 4.8,
    image: oneShoes,
    description: "Elegant classic heels for formal and evening looks.",
  },
  {
    id: 18,
    title: "White Sneakers",
    price: 75,
    rating: 4.7,
    image: twoShoes,
    description: "Clean white sneakers that go with almost everything.",
  },
  {
    id: 19,
    title: "Formal Shoes",
    price: 99,
    rating: 4.9,
    image: threeShoes,
    description: "Refined formal shoes for the office and special events.",
  },
  {
    id: 20,
    title: "Block Heels",
    price: 84,
    rating: 4.6,
    image: fourShoes,
    description: "Stable block heels that combine height with comfort.",
  },
  {
    id: 21,
    title: "Sport Sneakers",
    price: 79,
    rating: 4.8,
    image: fiveShoes,
    description: "Supportive sport sneakers for an active lifestyle.",
  },
  {
    id: 22,
    title: "Leather Casual",
    price: 92,
    rating: 4.7,
    image: sixShoes,
    description: "Casual leather shoes built for everyday wear.",
  },
  {
    id: 23,
    title: "Ballet Flats",
    price: 59,
    rating: 4.5,
    image: sevenShoes,
    description: "Simple, comfortable ballet flats for daily use.",
  },
  {
    id: 24,
    title: "Suede Loafers",
    price: 88,
    rating: 4.8,
    image: eightShoes,
    description: "Smart suede loafers with an easy slip-on fit.",
  },
  {
    id: 25,
    title: "Ballet Flats",
    price: 55,
    rating: 4.5,
    image: nineShoes,
    description: "Simple, comfortable ballet flats for daily use.",
  },
  {
    id: 26,
    title: "Suede Loafers",
    price: 80,
    rating: 4.8,
    image: tenShoes,
    description: "Smart suede loafers with an easy slip-on fit.",
  },
];

// featuredProducts1
export const featuredProducts1 = [
  {
    title: "Knit Sneakers",
    price: 89.99,
    rating: 4.8,
    image: oneFeaturedProducts1,
    description: "Lightweight knit sneakers for all-day comfort."
  },
  {
    title: "Urban Shield Jacket",
    price: 129.99,
    rating: 4.7,
    image: twoFeaturedProducts1,
    description: "A practical jacket designed for city life and changing weather."
  },
  {
    title: "Halo Table Lamp",
    price: 59.99,
    rating: 4.9,
    image: threeFeaturedProducts1,
    description: "A modern table lamp that casts a soft, warm glow."
  },
  {
    title: "Vacuum Pro",
    price: 349.99,
    rating: 4.6,
    image: fourFeaturedProducts1,
    description: "A powerful vacuum for quick and thorough cleaning."
  },
  {
    title: "Luna Lounge Chair",
    price: 279.99,
    rating: 4.8,
    image: fiveFeaturedProducts1,
    description: "A stylish lounge chair made for relaxing in comfort."
  },
  {
    title: "Hair Dryer",
    price: 99.99,
    rating: 4.7,
    image: sixFeaturedProducts1,
    description: "A handy hair dryer for fast, easy styling."
  },
  {
    id: 7,
    title: "Luna Lounge Chair",
    category: "Furniture",
    price: 279.99,
    rating: 4.8,
    image: sevenFeaturedProducts2,
    description: "A stylish lounge chair made for relaxing in comfort."
  },
  {
    id: 8,
    title: "Hair Dryer",
    category: "Beauty",
    price: 99.99,
    rating: 4.7,
    image: eightFeaturedProducts2,
    description: "A handy hair dryer for fast, easy styling."
  },
];

// featuredProducts2
export const featuredProducts2 = [
  {
    id: 1,
    title: "Knit Sneakers",
    category: "Shoes",
    price: 89.99,
    rating: 4.8,
    image: oneFeaturedProducts2,
    description: "Lightweight knit sneakers for all-day comfort."
  },
  {
    id: 2,
    title: "Urban Shield Jacket",
    category: "Clothing",
    price: 129.99,
    rating: 4.7,
    image: twoFeaturedProducts2,
    description: "A practical jacket designed for city life and changing weather."
  },
  {
    id: 3,
    title: "Halo Table Lamp",
    category: "Home Decor",
    price: 59.99,
    rating: 4.9,
    image: threeFeaturedProducts2,
    description: "A modern table lamp that casts a soft, warm glow."
  },
  {
    id: 4,
    title: "Vacuum Pro",
    category: "Home Appliances",
    price: 349.99,
    rating: 4.6,
    image: fourFeaturedProducts2,
    description: "A powerful vacuum for quick and thorough cleaning."
  },
  {
    id: 5,
    title: "Luna Lounge Chair",
    category: "Furniture",
    price: 279.99,
    rating: 4.8,
    image: fiveFeaturedProducts2,
    description: "A stylish lounge chair made for relaxing in comfort."
  },
  {
    id: 6,
    title: "AirFlow Ionic Hair Dryer",
    category: "Beauty",
    price: 99.99,
    rating: 4.7,
    image: sixFeaturedProducts2,
    description: "An ionic hair dryer for quick drying with less frizz."
  },
  {
    id: 7,
    title: "Luna Lounge Chair",
    category: "Furniture",
    price: 279.99,
    rating: 4.8,
    image: sevenFeaturedProducts2,
    description: "A stylish lounge chair made for relaxing in comfort."
  },
  {
    id: 8,
    title: "Hair Dryer",
    category: "Beauty",
    price: 99.99,
    rating: 4.7,
    image: eightFeaturedProducts2,
    description: "A handy hair dryer for fast, easy styling."
  }
];

// topSellers
export const topSellers = [
  {
    id: 58,
    title: "Classic Denim Jacket",
    price: 79,
    rating: 4.8,
    image: oneTopSellers,
    description: "A classic denim jacket that pairs with almost anything.",
  },
  {
    id: 59,
    title: "Everyday Sneakers",
    price: 85,
    rating: 4.7,
    image: twoTopSellers,
    description: "Comfortable sneakers made for daily wear.",
  },
  {
    id: 60,
    title: "Smart Watch",
    price: 199,
    rating: 4.9,
    image: threeTopSellers,
    description: "A smart watch that keeps track of your day.",
  },
  {
    id: 61,
    title: "Leather Backpack",
    price: 95,
    rating: 4.6,
    image: fourTopSellers,
    description: "A durable backpack with plenty of room.",
  },
  {
    id: 62,
    title: "Bluetooth Speaker",
    price: 59,
    rating: 4.7,
    image: fiveTopSellers,
    description: "A compact speaker with rich sound.",
  },
  {
    id: 63,
    title: "Ceramic Table Lamp",
    price: 45,
    rating: 4.5,
    image: sixTopSellers,
    description: "A warm table lamp for any room.",
  },
  {
    id: 64,
    title: "Cotton Sweatshirt",
    price: 54,
    rating: 4.8,
    image: sevenTopSellers,
    description: "A soft cotton sweatshirt for cool days.",
  },
  {
    id: 65,
    title: "Polarized Sunglasses",
    price: 39,
    rating: 4.6,
    image: eightTopSellers,
    description: "Lightweight sunglasses with polarized lenses.",
  },
];

// topSellers2
export const topSellers2 = [
  {
    id: 43,
    title: "Sky Blue Hoodie",
    price: 59,
    rating: 4.8,
    image: oneTopSellers2,
    description: "A cozy sky blue hoodie with a fresh, relaxed look.",
  },
  {
    id: 44,
    title: "White Leather Sneakers",
    price: 89,
    rating: 4.9,
    image: twoTopSellers2,
    description: "Sleek white leather sneakers for a clean, modern style.",
  },
  {
    id: 45,
    title: "Premium Smartphone",
    price: 999,
    rating: 4.9,
    image: threeTopSellers2,
    description: "A premium smartphone for smooth performance and great photos.",
  },
  {
    id: 46,
    title: "Wireless Headphones",
    price: 149,
    rating: 4.8,
    image: fourTopSellers2,
    description: "Wireless headphones for clear sound without cables.",
  },
  {
    id: 47,
    title: "Pink Leather Handbag",
    price: 79,
    rating: 4.7,
    image: fiveTopSellers2,
    description: "A chic pink leather handbag with room for daily essentials.",
  },
  {
    id: 48,
    title: "Modern Fabric Sofa",
    price: 649,
    rating: 4.8,
    image: sixTopSellers2,
    description: "A modern fabric sofa that brings comfort to your living room.",
  },
  {
    id: 49,
    title: "Rose Gold Wrist Watch",
    price: 179,
    rating: 4.7,
    image: sevenTopSellers2,
    description: "An elegant rose gold watch that completes any outfit.",
  },
  {
    id: 50,
    title: "Mint Cooking Pot",
    price: 69,
    rating: 4.8,
    image: eightTopSellers2,
    description: "A mint-colored cooking pot that adds charm to your kitchen.",
  },
  {
    id: 51,
    title: "Olive Casual Shirt",
    price: 49,
    rating: 4.7,
    image: nineTopSellers2,
    description: "A relaxed olive shirt for easy everyday styling.",
  },
  {
    id: 52,
    title: "Running Shoes",
    price: 94,
    rating: 4.8,
    image: tenTopSellers2,
    description: "Lightweight running shoes for training and daily jogs.",
  },
  {
    id: 53,
    title: "Tablet Pro",
    price: 699,
    rating: 4.9,
    image: elevenTopSellers2,
    description: "A high-performance tablet for work and creativity.",
  },
  {
    id: 54,
    title: "Gold Watch",
    price: 169,
    rating: 4.6,
    image: twelveTopSellers2,
    description: "A classic gold watch with a timeless look.",
  },
  {
    id: 55,
    title: "Peach Tote Bag",
    price: 74,
    rating: 4.7,
    image: thirteenTopSellers2,
    description: "A spacious peach tote for shopping, work or travel.",
  },
  {
    id: 56,
    title: "Lounge Chair",
    price: 389,
    rating: 4.8,
    image: fourteenTopSellers2,
    description: "A comfortable lounge chair for reading and unwinding.",
  },
  {
    id: 57,
    title: "Lavender Dutch Oven",
    price: 99,
    rating: 4.9,
    image: fifteenTopSellers2,
    description: "A lavender Dutch oven for slow cooking, stews and baking.",
  },
];