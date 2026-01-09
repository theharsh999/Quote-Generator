const mongoose = require('mongoose');
const Quote = require('./models/Quotes');

const quotes = [
  // Sad
  { text: "Some nights, the silence screams louder than any words ever could.", author: "Anonymous", category: "sad" },
  { text: "I learned to smile with cracks in my heart, hoping no one would notice.", author: "Anonymous", category: "sad" },
  { text: "The hardest goodbye is the one you never got to say.", author: "Anonymous", category: "sad" },
  { text: "I'm not lonely, I'm just tired of pretending everything is fine.", author: "Anonymous", category: "sad" },
  
  // Romantic
  { text: "You're the reason my heart learned a language words can't speak.", author: "Anonymous", category: "romantic" },
  { text: "In a room full of strangers, my eyes will always search for you.", author: "Anonymous", category: "romantic" },
  { text: "Falling for you wasn't a choice; staying is.", author: "Anonymous", category: "romantic" },
  { text: "Your voice is my favorite sound, your name my favorite word.", author: "Anonymous", category: "romantic" },
  
  // Comedy
  { text: "I'm on a seafood diet. I see food, and I eat it.", author: "Anonymous", category: "comedy" },
  { text: "My bed and I have a special relationship – we're perfect for each other, but my alarm clock keeps trying to break us up.", author: "Anonymous", category: "comedy" },
  { text: "I don't need a hair stylist, my pillow gives me a new look every morning.", author: "Anonymous", category: "comedy" },
  { text: "I'm not lazy, I'm just on energy-saving mode.", author: "Anonymous", category: "comedy" },
  
  // Health
  { text: "Your body is the only place you'll live forever – treat it like home.", author: "Anonymous", category: "health" },
  { text: "A healthy outside starts from a healthy inside.", author: "Anonymous", category: "health" },
  { text: "Sleep is not a luxury, it's a necessity your body begs for.", author: "Anonymous", category: "health" },
  { text: "Small steps every day lead to big changes over time.", author: "Anonymous", category: "health" }
];

const seedDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/quotesdb');
    console.log('Connected to MongoDB');
    
    await Quote.deleteMany({});
    console.log('Cleared existing quotes');
    
    await Quote.insertMany(quotes);
    console.log('Seeded 10 quotes successfully!');
    
    mongoose.connection.close();
  } catch (err) {
    console.error('Error seeding database:', err);
  }
};

seedDB();
