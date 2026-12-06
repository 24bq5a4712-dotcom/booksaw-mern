const Book = require('./models/Book');

// The books shown on the original BookSaw home page.
const books = [
  {
    "title": "Simple way of piece life",
    "author": "Armor Ramsey",
    "genre": "General",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/product-item1.jpg",
    "shelves": [
      "featured:1"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Great travel at desert",
    "author": "Sanchit Howdy",
    "genre": "General",
    "price": 38.0,
    "prevPrice": null,
    "image": "/images/product-item2.jpg",
    "shelves": [
      "featured:2"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "The lady beauty Scarlett",
    "author": "Arthur Doyle",
    "genre": "General",
    "price": 45.0,
    "prevPrice": null,
    "image": "/images/product-item3.jpg",
    "shelves": [
      "featured:3"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Once upon a time",
    "author": "Klien Marry",
    "genre": "General",
    "price": 35.0,
    "prevPrice": null,
    "image": "/images/product-item4.jpg",
    "shelves": [
      "featured:4"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Portrait photography",
    "author": "Adam Silber",
    "genre": "General",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item1.jpg",
    "shelves": [
      "all-genre:1"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Once upon a time",
    "author": "Klien Marry",
    "genre": "General",
    "price": 35.0,
    "prevPrice": null,
    "image": "/images/tab-item2.jpg",
    "shelves": [
      "all-genre:2"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Tips of simple lifestyle",
    "author": "Bratt Smith",
    "genre": "General",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item3.jpg",
    "shelves": [
      "all-genre:3"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Just felt from outside",
    "author": "Nicole Wilson",
    "genre": "General",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item4.jpg",
    "shelves": [
      "all-genre:4"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Peaceful Enlightment",
    "author": "Marmik Lama",
    "genre": "General",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item5.jpg",
    "shelves": [
      "all-genre:5"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Great travel at desert",
    "author": "Sanchit Howdy",
    "genre": "General",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item6.jpg",
    "shelves": [
      "all-genre:6"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Life among the pirates",
    "author": "Armor Ramsey",
    "genre": "General",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item7.jpg",
    "shelves": [
      "all-genre:7"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Simple way of piece life",
    "author": "Armor Ramsey",
    "genre": "Business",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item8.jpg",
    "shelves": [
      "all-genre:8",
      "business:4"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Peaceful Enlightment",
    "author": "Marmik Lama",
    "genre": "Business",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item2.jpg",
    "shelves": [
      "business:1"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Great travel at desert",
    "author": "Sanchit Howdy",
    "genre": "Business",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item4.jpg",
    "shelves": [
      "business:2"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Life among the pirates",
    "author": "Armor Ramsey",
    "genre": "Business",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item6.jpg",
    "shelves": [
      "business:3"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Peaceful Enlightment",
    "author": "Marmik Lama",
    "genre": "Technology",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item1.jpg",
    "shelves": [
      "technology:1",
      "romantic:1"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Great travel at desert",
    "author": "Sanchit Howdy",
    "genre": "Technology",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item3.jpg",
    "shelves": [
      "technology:2",
      "romantic:2"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Life among the pirates",
    "author": "Armor Ramsey",
    "genre": "Technology",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item5.jpg",
    "shelves": [
      "technology:3",
      "romantic:3",
      "adventure:1",
      "fictional:1"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Simple way of piece life",
    "author": "Armor Ramsey",
    "genre": "Technology",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/tab-item7.jpg",
    "shelves": [
      "technology:4",
      "romantic:4",
      "adventure:2",
      "fictional:2"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Simple way of piece life",
    "author": "Armor Ramsey",
    "genre": "General",
    "price": 40.0,
    "prevPrice": 50.0,
    "image": "/images/product-item5.jpg",
    "shelves": [
      "offer:1"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Great travel at desert",
    "author": "Sanchit Howdy",
    "genre": "General",
    "price": 38.0,
    "prevPrice": 30.0,
    "image": "/images/product-item6.jpg",
    "shelves": [
      "offer:2"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "The lady beauty Scarlett",
    "author": "Arthur Doyle",
    "genre": "General",
    "price": 45.0,
    "prevPrice": 35.0,
    "image": "/images/product-item7.jpg",
    "shelves": [
      "offer:3"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Once upon a time",
    "author": "Klien Marry",
    "genre": "General",
    "price": 35.0,
    "prevPrice": 25.0,
    "image": "/images/product-item8.jpg",
    "shelves": [
      "offer:4"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Simple way of piece life",
    "author": "Armor Ramsey",
    "genre": "General",
    "price": 40.0,
    "prevPrice": null,
    "image": "/images/product-item2.jpg",
    "shelves": [
      "offer:5"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  },
  {
    "title": "Birds gonna be happy",
    "author": "Timbur Hood",
    "genre": "General",
    "price": 45.0,
    "prevPrice": null,
    "image": "/images/single-image.jpg",
    "shelves": [
      "bestseller:1"
    ],
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero ipsum enim pharetra hac."
  }
];

module.exports = async function seedBooks() {
  if (await Book.countDocuments({})) return;
  await Book.insertMany(books);
  console.log(`Added ${books.length} starter books`);
};
