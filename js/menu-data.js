/* =========================================================
   menu-data.js – single source of truth for the menu.
   Data structure: array of category objects, each holding
   an array of item objects { name, price, tags[] }.
   Used by menu.js (full menu) and main.js (home "featured").
   ========================================================= */

const CATEGORIES = [
  { id: "classic-dosa",  name: "Classic Dosa",        group: "dosa",     image: "images/dosa.png" },
  { id: "kids-dosa",     name: "Kid's Special Dosa",  group: "dosa",     image: "images/dosa.png" },
  { id: "flavoured-dosa",name: "Flavoured Dosa",      group: "dosa",     image: "images/dosa.png" },
  { id: "masala-dosa",   name: "Stuffed Masala Dosa", group: "dosa",     image: "images/dosa.png" },
  { id: "mysore-dosa",   name: "Stuffed Mysore Dosa", group: "dosa",     image: "images/mix magic masala.png" },
  { id: "chinese-dosa",  name: "Chinese Dosa",        group: "dosa",     image: "images/masala dosa.png" },
  { id: "fancy-dosa",    name: "Fancy Dosa",          group: "dosa",     image: "images/masala dosa.png" },
  { id: "bhaji-dosa",    name: "Bhaji Dosa",          group: "dosa",     image: "images/matka dosa.png" },
  { id: "special-dosa",  name: "Special Dosa",        group: "dosa",     image: "images/signatur dosa.png" },
  { id: "pav-bhaji",     name: "Pav Bhaji",           group: "pavbhaji", image: "images/pav bhaji.png" },
  { id: "pulav",         name: "Pulav",               group: "pulav",    image: "images/pulav nor.png" }
];

/* tags: "cheese", "spicy", "jain", "kids", "chef" (chef's special / featured) */
const MENU = {
  "classic-dosa": [
    { name: "Plain Dosa", price: 70, tags: ["jain"] },
    { name: "Nylon Dosa", price: 80, tags: [] },
    { name: "Gwalior Dosa", price: 90, tags: [] }
  ],
  "kids-dosa": [
    { name: "Cheese Schezwan Dosa", price: 110, tags: ["cheese", "kids"] },
    { name: "Cheese Paper Dosa", price: 90, tags: ["cheese", "kids"] }
  ],
  "flavoured-dosa": [
    { name: "Mini Dosa", price: 90, tags: ["kids"] },
    { name: "Jeera Mari Dosa", price: 90, tags: [] },
    { name: "Onion Magic Plain Dosa", price: 90, tags: [] },
    { name: "Garlic Hot Paper Dosa", price: 90, tags: ["spicy"] },
    { name: "Tomato Dosa", price: 90, tags: [] },
    { name: "Schezwan Plain Dosa", price: 90, tags: ["spicy"] }
  ],
  "masala-dosa": [
    { name: "Masala Dosa", price: 90, tags: ["chef"] },
    { name: "Onion Masala Dosa", price: 110, tags: [] },
    { name: "Palak Garlic Masala Dosa", price: 130, tags: [] },
    { name: "Hariyali Masala Dosa", price: 130, tags: [] },
    { name: "Chatpata Masala Dosa", price: 130, tags: ["spicy"] },
    { name: "Paneer Masala Dosa", price: 140, tags: [] },
    { name: "Gwalior Masala Dosa", price: 130, tags: [] },
    { name: "Cheese Aloo Palak Dosa", price: 160, tags: ["cheese"] },
    { name: "Schezwan Masala Dosa", price: 130, tags: ["spicy"] },
    { name: "Cheese Masala Dosa", price: 140, tags: ["cheese"] },
    { name: "Cheese Schezwan Masala Dosa", price: 160, tags: ["cheese", "spicy"] },
    { name: "Cheese Gwalior Masala Dosa", price: 160, tags: ["cheese"] }
  ],
  "mysore-dosa": [
    { name: "South Mysore Masala Dosa", price: 110, tags: ["spicy"] },
    { name: "Separate Mysore Dosa", price: 140, tags: [] },
    { name: "South Paneer Mysore Masala Dosa", price: 150, tags: [] },
    { name: "South Cheese Mysore Masala Dosa", price: 160, tags: ["cheese"] },
    { name: "Cheese Onion Mysore Masala Dosa", price: 170, tags: ["cheese"] },
    { name: "Cheese Hariyali Mysore Masala Dosa", price: 170, tags: ["cheese"] },
    { name: "Mix Magic Mysore Masala Dosa", price: 180, tags: ["chef"] },
    { name: "Cheese Paneer Chilli Dosa", price: 180, tags: ["cheese", "spicy"] }
  ],
  "chinese-dosa": [
    { name: "Chinese Dosa", price: 130, tags: ["spicy"] },
    { name: "Cheese Chinese Dosa", price: 160, tags: ["cheese"] },
    { name: "Spring Roll Dosa", price: 170, tags: [] }
  ],
  "fancy-dosa": [
    { name: "Paneer Fancy Dosa", price: 170, tags: [] },
    { name: "Cheese Jini Roll", price: 170, tags: ["cheese", "kids"] },
    { name: "Cheese Fancy Dosa", price: 170, tags: ["cheese"] }
  ],
  "bhaji-dosa": [
    { name: "Mysore Paneer Tikka Dosa", price: 160, tags: ["spicy"] },
    { name: "Gotala Dosa", price: 170, tags: [] },
    { name: "Matka Dosa", price: 210, tags: ["chef"] }
  ],
  "special-dosa": [
    { name: "Pizza Dosa", price: 180, tags: ["cheese", "kids"] },
    { name: "Raja Rani Dosa", price: 180, tags: [] },
    { name: "Family Dilbar Dosa", price: 180, tags: [] },
    { name: "Live Hub Dosa", price: 180, tags: [] },
    { name: "Special Pizza Dosa", price: 260, tags: ["cheese"] },
    { name: "Shree Balaji Dosa", price: 260, tags: [] },
    { name: "Spice Route Signature Dosa", price: 260, tags: ["chef"] }
  ],
  "pav-bhaji": [
    { name: "Butter Pav Bhaji", price: 100, tags: ["chef"] },
    { name: "Tadka Pav Bhaji", price: 100, tags: ["spicy"] },
    { name: "Paneer Pav Bhaji", price: 120, tags: [] },
    { name: "Jain Pav Bhaji", price: 120, tags: ["jain"] },
    { name: "Swaminarayan Pav Bhaji", price: 120, tags: ["jain"] },
    { name: "Cheese Pav Bhaji", price: 140, tags: ["cheese"] },
    { name: "Extra Bun (Pav)", price: 10, tags: [] }
  ],
  "pulav": [
    { name: "Tava Pulav", price: 100, tags: [] },
    { name: "Masala Pulav", price: 100, tags: ["spicy"] },
    { name: "Veg Pulav", price: 100, tags: [] },
    { name: "Kashmiri Pulav", price: 150, tags: [] },
    { name: "Paneer Pulav", price: 150, tags: [] },
    { name: "Cheese Pulav", price: 150, tags: ["cheese"] },
    { name: "Shahi Special Pulav", price: 200, tags: ["chef"] }
  ]
};

const TAG_LABELS = { cheese: "Cheese", spicy: "Spicy", jain: "Jain", kids: "Kids", chef: "Chef's pick" };

/* Short descriptions for the featured (chef's pick) dishes shown on the home page */
const FEATURED_NOTES = {
  "Masala Dosa": "Crisp golden dosa with spiced potato bhaji, coconut chutney and sambar.",
  "Mix Magic Mysore Masala Dosa": "Red Mysore chutney, mixed vegetables and our house masala.",
  "Matka Dosa": "A loaded dosa served with bhaji in a traditional clay matka.",
  "Spice Route Signature Dosa": "Our biggest dosa: cheese, paneer and four chutneys.",
  "Butter Pav Bhaji": "Slow-cooked bhaji finished with butter, onion and lemon.",
  "Shahi Special Pulav": "Fragrant rice with dry fruits, paneer and a royal masala."
};
