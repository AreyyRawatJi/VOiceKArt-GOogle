/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const GROCERY_CATALOG = [
  // Grains & Atta
  {
    id: "atta_ashirvad",
    name: "Aashirvaad Atta",
    price: 320,
    unit: "kg",
    category: "Grains",
    aliases: ["atta", "floor", "wheat floor", "gehun ka atta", "gahu", "kanika"]
  },
  {
    id: "rice_basmati",
    name: "Basmati Rice",
    price: 150,
    unit: "kg",
    category: "Grains",
    aliases: ["rice", "chawal", "tandul", "arisi", "vari"]
  },
  {
    id: "dal_tur",
    name: "Toor Dal",
    price: 180,
    unit: "kg",
    category: "Grains",
    aliases: ["dal", "tuvar dal", "toor dal", "paruppu", "pappu"]
  },

  // Dairy
  {
    id: "milk_amul",
    name: "Amul Gold Milk",
    price: 66,
    unit: "litre",
    category: "Dairy",
    aliases: ["milk", "doodh", "dudh", "paal", "palu"]
  },
  {
    id: "paneer_fresh",
    name: "Fresh Paneer",
    price: 120,
    unit: "gm",
    category: "Dairy",
    aliases: ["paneer", "cottage cheese"]
  },
  {
    id: "curd_cup",
    name: "Amul Masti Curd",
    price: 45,
    unit: "gm",
    category: "Dairy",
    aliases: ["curd", "dahi", "thayir", "perugu"]
  },

  // Vegetables
  {
    id: "potato",
    name: "Potato (Alu)",
    price: 40,
    unit: "kg",
    category: "Vegetables",
    aliases: ["potato", "aaloo", "alu", "batata", "urulaikizhangu"]
  },
  {
    id: "onion",
    name: "Onion",
    price: 50,
    unit: "kg",
    category: "Vegetables",
    aliases: ["onion", "pyaaz", "pyaaj", "kanda", "vengayam"]
  },
  {
    id: "tomato",
    name: "Tomato",
    price: 30,
    unit: "kg",
    category: "Vegetables",
    aliases: ["tomato", "tamatar", "thakkali", "thakkali"]
  },
  {
    id: "chilli",
    name: "Green Chilli",
    price: 15,
    unit: "gm",
    category: "Vegetables",
    aliases: ["chilli", "mirch", "mirchi", "pachamilagai"]
  },

  // Fruits
  {
    id: "banana",
    name: "Banana",
    price: 60,
    unit: "dozen",
    category: "Fruits",
    aliases: ["banana", "kela", "kel", "vazhaipazham", "arati pandu"]
  },
  {
    id: "apple",
    name: "Royal Gala Apple",
    price: 250,
    unit: "kg",
    category: "Fruits",
    aliases: ["apple", "seb", "apple"]
  },

  // Household
  {
    id: "detergent_surf",
    name: "Surf Excel Matic",
    price: 150,
    unit: "kg",
    category: "Household",
    aliases: ["detergent", "powder", "sabun", "surf"]
  },
  {
    id: "dish_wash",
    name: "Vim Bar",
    price: 20,
    unit: "pc",
    category: "Household",
    aliases: ["soap", "vim", "bartan sabun"]
  },

  // Beverages & Snacks
  {
    id: "tea",
    name: "Taj Mahal Tea",
    price: 200,
    unit: "gm",
    category: "Beverages",
    aliases: ["tea", "chai", "chay", "thanneer"]
  },
  {
    id: "coffee",
    name: "Nescafe Classic",
    price: 160,
    unit: "gm",
    category: "Beverages",
    aliases: ["coffee", "kaapi"]
  },
  {
    id: "maggi",
    name: "Maggi Noodles",
    price: 14,
    unit: "pc",
    category: "Snacks",
    aliases: ["maggi", "noodles", "chowmein"]
  },
  {
    id: "chips_lays",
    name: "Lays Classic",
    price: 20,
    unit: "pc",
    category: "Snacks",
    aliases: ["chips", "lays", "wafer"]
  },
  
  // Medicines (Basic OTC)
  {
    id: "paracetamol",
    name: "Paracetamol (Dolo 650)",
    price: 30,
    unit: "strip",
    category: "Medicines",
    aliases: ["dolo", "fever medicine", "paracetamol", "bukhar ki dawai"]
  },
  {
    id: "vicks",
    name: "Vicks Vaporub",
    price: 50,
    unit: "pc",
    category: "Medicines",
    aliases: ["vicks", "cold medicine", "sardi ki dawai"]
  }
];

export const CATEGORIES = [
  "Grains", "Dairy", "Vegetables", "Fruits", "Beverages", "Snacks", "Household", "Medicines"
];

export const UNITS = ["kg", "gram", "gm", "litre", "liter", "ml", "packet", "pc", "dozen", "strip"];
