import mongoose from "mongoose";
import Package from "./models/package.model.js";
import dotenv from "dotenv";

dotenv.config();

const samplePackages = [
  {
    packageName: "Paris Romantic Getaway",
    packageDescription: "Experience the magic of Paris with romantic evenings, world-class cuisine, and iconic landmarks.",
    packageDestination: "Paris, France",
    packageDays: 5,
    packageNights: 4,
    packageAccommodation: "5 Star Hotel",
    packageTransportation: "Flight",
    packageMeals: "Breakfast",
    packageActivities: "City Tour, Eiffel Tower, Louvre Museum, Seine River Cruise",
    packagePrice: 1299,
    packageDiscountPrice: 999,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/2346/outdoors-vacation-eiffel-tower-paris.jpg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/57403/pexels-photo-57403.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "Tokyo Cultural Experience",
    packageDescription: "Discover ancient temples, modern technology, and traditional Japanese culture in Tokyo.",
    packageDestination: "Tokyo, Japan",
    packageDays: 7,
    packageNights: 6,
    packageAccommodation: "4 Star Hotel",
    packageTransportation: "Flight",
    packageMeals: "Half Board",
    packageActivities: "Temple Visit, Sumo Wrestling, Tea Ceremony, Shopping Districts",
    packagePrice: 1599,
    packageDiscountPrice: 1299,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/416676/pexels-photo-416676.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "Bali Beach Paradise",
    packageDescription: "Relax on pristine beaches, explore tropical jungles, and experience Balinese culture.",
    packageDestination: "Bali, Indonesia",
    packageDays: 5,
    packageNights: 4,
    packageAccommodation: "Resort",
    packageTransportation: "Flight",
    packageMeals: "All Inclusive",
    packageActivities: "Beach Relaxation, Temple Tours, Surfing, Yoga Sessions",
    packagePrice: 899,
    packageDiscountPrice: 699,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/627399/pexels-photo-627399.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "New York City Explorer",
    packageDescription: "Explore the city that never sleeps with Broadway shows, world-class museums, and iconic landmarks.",
    packageDestination: "New York, USA",
    packageDays: 4,
    packageNights: 3,
    packageAccommodation: "4 Star Hotel",
    packageTransportation: "Flight",
    packageMeals: "Breakfast",
    packageActivities: "Broadway Show, Museum Tours, Statue of Liberty, Times Square",
    packagePrice: 1199,
    packageDiscountPrice: 899,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/399159/pexels-photo-399159.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "Swiss Alps Adventure",
    packageDescription: "Experience breathtaking mountain views, pristine lakes, and charming villages in the Swiss Alps.",
    packageDestination: "Switzerland",
    packageDays: 6,
    packageNights: 5,
    packageAccommodation: "Resort",
    packageTransportation: "Train",
    packageMeals: "Half Board",
    packageActivities: "Mountain Hiking, Skiing, Lake Activities, Village Tours",
    packagePrice: 1399,
    packageDiscountPrice: 1099,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/632576/pexels-photo-632576.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "Dubai Luxury Escape",
    packageDescription: "Indulge in luxury shopping, desert adventures, and modern architecture in Dubai.",
    packageDestination: "Dubai, UAE",
    packageDays: 4,
    packageNights: 3,
    packageAccommodation: "5 Star Hotel",
    packageTransportation: "Flight",
    packageMeals: "Full Board",
    packageActivities: "Desert Safari, Shopping Mall Tour, Burj Khalifa, Beach Club",
    packagePrice: 1099,
    packageDiscountPrice: 799,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/1370967/pexels-photo-1370967.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/358636/hieght-arrow-right-top-358636.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "Caribbean Cruise Adventure",
    packageDescription: "Sail through crystal-clear waters, visit tropical islands, and enjoy world-class dining and entertainment.",
    packageDestination: "Caribbean",
    packageDays: 7,
    packageNights: 6,
    packageAccommodation: "Villa",
    packageTransportation: "Cruise",
    packageMeals: "All Inclusive",
    packageActivities: "Water Sports, Island Hopping, Beach Days, Live Entertainment",
    packagePrice: 1499,
    packageDiscountPrice: 1199,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "Rome Historical Tour",
    packageDescription: "Walk through history exploring ancient ruins, Renaissance art, and Italian cuisine.",
    packageDestination: "Rome, Italy",
    packageDays: 4,
    packageNights: 3,
    packageAccommodation: "4 Star Hotel",
    packageTransportation: "Flight",
    packageMeals: "Breakfast",
    packageActivities: "Colosseum Tour, Vatican Museums, Roman Forum, Food Tasting",
    packagePrice: 899,
    packageDiscountPrice: 649,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/2362006/pexels-photo-2362006.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "Barcelona City Break",
    packageDescription: "Discover Gaudí's masterpieces, vibrant nightlife, and Mediterranean beaches in Barcelona.",
    packageDestination: "Barcelona, Spain",
    packageDays: 4,
    packageNights: 3,
    packageAccommodation: "4 Star Hotel",
    packageTransportation: "Flight",
    packageMeals: "Breakfast",
    packageActivities: "Sagrada Familia, Park Güell, Beach Time, Tapas Tasting",
    packagePrice: 799,
    packageDiscountPrice: 599,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/1559827/pexels-photo-1559827.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/2641886/pexels-photo-2641886.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
  {
    packageName: "Maldives Honeymoon",
    packageDescription: "Perfect honeymoon destination with overwater bungalows, pristine beaches, and water sports.",
    packageDestination: "Maldives",
    packageDays: 5,
    packageNights: 4,
    packageAccommodation: "Villa",
    packageTransportation: "Flight",
    packageMeals: "All Inclusive",
    packageActivities: "Snorkeling, Diving, Spa Services, Private Beach Dinners",
    packagePrice: 2099,
    packageDiscountPrice: 1699,
    packageOffer: true,
    packageImages: [
      "https://images.pexels.com/photos/1231681/pexels-photo-1231681.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=600",
    ],
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB");

    // Clear existing packages
    await Package.deleteMany({});
    console.log("Cleared existing packages");

    // Insert sample packages
    await Package.insertMany(samplePackages);
    console.log("✅ Successfully added 10 sample packages to database");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
