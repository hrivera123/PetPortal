const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pet-adoption';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Pet Schema (same as in server.js)
const petSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  breed: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  adopted: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Pet = mongoose.model('Pet', petSchema);

// Sample data to seed the database
const samplePets = [
  {
    name: 'Mochi',
    breed: 'Chow Chow',
    age: '4 months',
    description: 'Loves belly rubs and cozy blankets.',
    image: 'assets/mochi.jpg'
  },
  {
    name: 'Biscuit',
    breed: 'Cocker Spaniel',
    age: '3.5 years',
    description: 'Wagging tail explorer with a love for squeaky toys.',
    image: 'assets/buiscuit.jpg'
  },
  {
    name: 'Pumpkin',
    breed: 'Golden Retriever',
    age: '4 years',
    description: 'Gentle and affectionate, loves everyone she meets.',
    image: 'assets/pumpkin.jpg'
  },
  {
    name: 'Luna',
    breed: 'Australian Shepherd',
    age: '2 years',
    description: 'Smart Aussie with endless energy and a love for fetch.',
    image: 'assets/luna.jpg'
  },
  {
    name: 'Max',
    breed: 'Golden Retriever',
    age: '5 years',
    description: 'Golden heart and golden fur — a perfect family dog.',
    image: 'assets/max.jpg'
  },
  {
    name: 'Rocky',
    breed: 'German Shepherd',
    age: '4.5 years',
    description: 'Loyal protector who loves fetch and obedience games.',
    image: 'assets/rocky.jpg'
  },
  {
    name: 'Daisy',
    breed: 'Beagle',
    age: '3 years',
    description: 'Curious sniffer with a nose for fun.',
    image: 'assets/daisy.jpg'
  },
  {
    name: 'Ziggy',
    breed: 'English Bulldog',
    age: '6 years',
    description: 'Low-key couch potato who loves snacks and naps.',
    image: 'assets/ziggy.jpg'
  },
  {
    name: 'Cleo',
    breed: 'Siamese Cat',
    age: '2.5 years',
    description: 'Regal beauty who enjoys sunbathing and gentle pets.',
    image: 'assets/cleo.jpg'
  },
  {
    name: 'Milo',
    breed: 'Tabby Cat',
    age: '1 year',
    description: 'Playful tabby with a curious streak and big purrs.',
    image: 'assets/milo.jpg'
  },
  {
    name: 'Whiskers',
    breed: 'Maine Coon',
    age: '4 years',
    description: 'Big softie who loves to nap on your lap.',
    image: 'assets/whiskers.jpg'
  },
  {
    name: 'Neko',
    breed: 'Russian Blue',
    age: '3 years',
    description: 'Shy at first but melts into cuddles once she trusts you.',
    image: 'assets/neko.jpg'
  }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await Pet.deleteMany({});
    console.log('Cleared existing pet data');

    // Insert sample data
    const createdPets = await Pet.insertMany(samplePets);
    console.log(`Successfully seeded ${createdPets.length} pets to the database`);

    // Display the seeded pets
    console.log('Seeded pets:');
    createdPets.forEach(pet => {
      console.log(`- ${pet.name} (${pet.breed}) - ${pet.age}`);
    });

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    // Close the connection
    mongoose.connection.close();
  }
}

// Run the seed function
seedDatabase();
