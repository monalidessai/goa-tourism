export interface DishItem {
  id: string
  name: string
  price: number
  desc: string
  isVeg: boolean
  isBestseller?: boolean
  category: 'starters' | 'goan' | 'mains' | 'tandoor' | 'desserts' | 'drinks'
  image?: string
  imageUrl?: string
}

export interface RestaurantReview {
  id: string
  author: string
  avatar: string
  rating: number
  date: string
  comment: string
  photos?: string[]
}

export interface NearbyAttraction {
  name: string
  distance: string
  desc: string
}

export interface RestaurantDetail {
  id: string
  name: string
  slug: string
  tagline: string
  about: string
  category: 'casual' | 'family' | 'veg' | 'shack' | 'multi' | 'fine' | 'cafe'
  categoryLabel: string
  cuisine: string[]
  location: string
  fullAddress: string
  landmark: string
  region: 'North Goa' | 'South Goa' | 'Panaji'
  rating: number
  reviewsCount: number
  priceForTwo: string
  priceRange: '₹' | '₹₹' | '₹₹₹'
  isVeg: boolean
  hasNonVeg: boolean
  featuredOffer?: string
  couponCode?: string
  discountPercent?: number
  image: string
  gallery: string[]
  logoText: string
  logoBg: string
  openingHours: string
  schedule: { [day: string]: string }
  phone: string
  whatsapp: string
  popularDishes: string[]
  amenities: string[]
  nearbyAttractions?: NearbyAttraction[]
  menu: DishItem[]
  reviews: RestaurantReview[]
}

export const RESTAURANTS_DATA: RestaurantDetail[] = [
  {
    id: 'mos-cafe-panjim-goa',
    name: "MO's Cafe",
    slug: 'mos-cafe-panjim-goa',
    tagline: 'Boutique Cafe in Fontainhas serving Artisanal Brews, Sourdough & Continental Delicacies',
    about:
      "Tucked away in the vibrant Latin Quarter of Fontainhas, MO's Cafe is a charming boutique sanctuary celebrated for its laid-back heritage vibe, freshly baked sourdough tartines, specialty coffees, and wholesome European-Mediterranean breakfasts. Adorned with lush green plants, warm wooden fixtures, and quaint cafe seating, it provides the quintessential Panaji cafe experience where time slows down over a warm brew and gourmet treats.",
    category: 'cafe',
    categoryLabel: 'Boutique Cafe',
    cuisine: ['Artisanal Coffee', 'Sourdough & Bagels', 'Continental', 'Health Bowls'],
    location: 'Panaji, North Goa',
    fullAddress: 'H.No E-365, Rua Miguel Vicent Abreu, Panaji, Goa 403001',
    landmark: 'Near Mandovi River & Immaculate Conception Church, Fontainhas',
    region: 'Panaji',
    rating: 4.8,
    reviewsCount: 1420,
    priceForTwo: '₹800',
    priceRange: '₹₹',
    isVeg: true,
    hasNonVeg: true,
    featuredOffer: 'Flat 15% Off',
    couponCode: 'MOSCAFE15',
    discountPercent: 15,
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
    ],
    logoText: "mo's\ncafeteria",
    logoBg: 'bg-white text-stone-900 border-2 border-stone-800',
    openingHours: '08:30 AM – 10:30 PM',
    schedule: {
      Monday: '08:30 AM – 10:30 PM',
      Tuesday: '08:30 AM – 10:30 PM',
      Wednesday: '08:30 AM – 10:30 PM',
      Thursday: '08:30 AM – 10:30 PM',
      Friday: '08:30 AM – 11:00 PM',
      Saturday: '08:30 AM – 11:00 PM',
      Sunday: '08:30 AM – 10:30 PM',
    },
    phone: '+91 832 242 8899',
    whatsapp: '+918322428899',
    popularDishes: ['Avocado Sourdough Tartine', 'Nutella French Toast', 'Pour-Over Cold Brew', 'Greek Salad Bowl'],
    amenities: [
      'Heritage Portuguese Ambiance', 'Indoor AC & Porch Seating', 'High Speed Wi-Fi',
      'Pet Friendly', 'Artisan Bakery', 'Specialty Coffee Bar', 'Accepts UPI & Cards',
    ],
    nearbyAttractions: [
      {
        name: 'Kala Academy',
        distance: '5 minutes',
        desc: 'an iconic cultural centre in Goa, known for hosting music and dance performances. It’s an excellent place to check out local arts and events.',
      },
      {
        name: 'Our Lady of the Immaculate Conception Church',
        distance: '3 minutes walk',
        desc: 'a grand 16th-century Portuguese landmark perched above the historic Panaji municipal square with zig-zag staircases.',
      },
      {
        name: 'Fontainhas Latin Quarter',
        distance: 'right outside',
        desc: 'Asia’s only surviving Latin Quarter featuring narrow colorful cobbled lanes, maroon balconies, and traditional azulejo tile murals.',
      },
      {
        name: 'Mandovi River Promenade & Cruises',
        distance: '4 minutes walk',
        desc: 'a scenic riverwalk with floating sunset cruises and riverfront views towards Betim.',
      },
    ],
    menu: [
      {
        id: 'mo-1',
        name: 'Avocado & Poached Egg Tartine',
        price: 360,
        desc: 'Hass avocado mash, soft poached organic eggs, chili oil, microgreens on house sourdough.',
        isVeg: false,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'mo-2',
        name: 'Classic Fontainhas Club Sandwich',
        price: 380,
        desc: 'Grilled chicken breast or smoked paneer, fried egg, aged cheddar, herbed aioli on multigrain.',
        isVeg: false,
        isBestseller: true,
        category: 'mains',
      },
      {
        id: 'mo-3',
        name: 'Mediterranean Mezze Bowl',
        price: 340,
        desc: 'Beetroot hummus, crispy falafel, tabbouleh, pickled olives, grilled pita triangles.',
        isVeg: true,
        isBestseller: true,
        category: 'mains',
      },
      {
        id: 'mo-4',
        name: 'Berry Brioche French Toast',
        price: 290,
        desc: 'Golden soaked brioche topped with whipped mascarpone, fresh berry compote, maple syrup.',
        isVeg: true,
        category: 'desserts',
      },
      {
        id: 'mo-5',
        name: 'Signature Pour-Over Cold Brew',
        price: 220,
        desc: '16-hour steeped Arabica roast with notes of cocoa and citrus over crystal ice.',
        isVeg: true,
        category: 'drinks',
      },
    ],
    reviews: [
      {
        id: 'rev-mo1',
        author: 'Diya Fernandes',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150',
        rating: 5,
        date: 'October 24, 2026',
        comment: "The cutest cafe in Fontainhas! Sourdough bread is out of this world and the staff is super welcoming. Used the 15% off deal seamlessly at billing.",
      },
      {
        id: 'rev-mo2',
        author: 'Arjun Verma',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
        rating: 5,
        date: 'October 18, 2026',
        comment: 'Peaceful vibe, incredible pour-over coffee, and great Wi-Fi to read or work. A must-visit whenever you are in Panaji.',
      },
    ],
  },
  {
    id: 'fortunes-feast',
    name: "Fortune's Feast & Tandoor",
    slug: 'fortunes-feast',
    tagline: 'Hearty Family Feasts, Clay Oven Kebabs & Coastal Curries',
    about:
      "Fortune's Feast is one of Calangute's most beloved family dining destinations. Situated right near the Calangute bustling main circle, it offers a welcoming, spacious indoor air-conditioned hall as well as a charming open-air garden terrace. Known for its melt-in-mouth tandoori kebabs, slow-simmered Dal Makhani, and fresh coastal Goan fish fries, it is the ideal spot for families and groups looking for comforting, authentic flavors at reasonable prices.",
    category: 'family',
    categoryLabel: 'Family Style',
    cuisine: ['North Indian', 'Tandoori Grills', 'Coastal Curries', 'Mughlai'],
    location: 'Calangute Main Circle, North Goa',
    fullAddress: 'Plot 42, Calangute-Baga Road, Near St. Anthony Chapel, Calangute, Goa 403516',
    landmark: 'Opposite Calangute Post Office',
    region: 'North Goa',
    rating: 4.7,
    reviewsCount: 960,
    priceForTwo: '₹1,100',
    priceRange: '₹₹',
    isVeg: false,
    hasNonVeg: true,
    featuredOffer: 'Flat 15% Off',
    couponCode: 'FORTUNE15',
    discountPercent: 15,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800',
    ],
    logoText: 'Fortune',
    logoBg: 'bg-purple-950 text-pink-300',
    openingHours: '11:30 AM – 11:30 PM',
    schedule: {
      Monday: '11:30 AM – 11:30 PM',
      Tuesday: '11:30 AM – 11:30 PM',
      Wednesday: '11:30 AM – 11:30 PM',
      Thursday: '11:30 AM – 11:30 PM',
      Friday: '11:30 AM – 11:30 PM',
      Saturday: '11:30 AM – 12:00 AM',
      Sunday: '11:30 AM – 12:00 AM',
    },
    phone: '+91 832 278 4500',
    whatsapp: '+91 98221 78900',
    popularDishes: ['Murgh Malai Tikka', 'Dal Makhani', 'Surmai Rawa Fry', 'Butter Garlic Naan'],
    amenities: [
      'Air Conditioned Dining',
      'Family & Group Seating',
      'Full Bar & Chilled Beers',
      'Valet Parking Available',
      'Free High-Speed Wi-Fi',
      'Kids Menu Available',
      'Cards & UPI Accepted',
      'Live Sports Screening',
    ],
    menu: [
      {
        id: 'd1',
        name: 'Murgh Malai Tikka',
        price: 430,
        desc: 'Boneless chicken chunks marinated in rich cream, processed cheese, green cardamom, and mild spices, charcoal grilled.',
        isVeg: false,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'd2',
        name: 'Surmai (Kingfish) Rawa Fry',
        price: 490,
        desc: 'Fresh Kingfish cutlet marinated with Goan red peri-peri masala, coated with semolina and pan-fried crisp.',
        isVeg: false,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'd3',
        name: 'Paneer Angara Tikka',
        price: 360,
        desc: 'Cubes of cottage cheese coated in spicy mustard curd marinade, barbecued with capsicum and baby onions.',
        isVeg: true,
        category: 'starters',
      },
      {
        id: 'd4',
        name: 'Goan Prawn Curry Rice',
        price: 460,
        desc: 'Fresh sea prawns simmered in stone-ground coconut, Kashmiri red chili, coriander, and sour kokum with steamed rice.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'd5',
        name: 'Chicken Xacuti',
        price: 440,
        desc: 'Traditional Goan curry prepared with white poppy seeds, dried coconut flakes, and sixteen toasted spices.',
        isVeg: false,
        category: 'goan',
      },
      {
        id: 'd6',
        name: 'Dal Makhani',
        price: 320,
        desc: 'Whole black lentils and kidney beans slow cooked overnight over glowing charcoal with butter and cream.',
        isVeg: true,
        isBestseller: true,
        category: 'mains',
      },
      {
        id: 'd7',
        name: 'Butter Chicken Grand Style',
        price: 460,
        desc: 'Tandoori chicken shredded and tossed in satin smooth tomato gravy with pure butter, fenugreek, and honey.',
        isVeg: false,
        category: 'mains',
      },
      {
        id: 'd8',
        name: 'Garlic Butter Naan',
        price: 90,
        desc: 'Tandoor baked refined flour leavened bread slathered with freshly minced garlic and salted butter.',
        isVeg: true,
        category: 'tandoor',
      },
      {
        id: 'd9',
        name: 'Authentic Goan Bebinca',
        price: 240,
        desc: 'Warm seven-layered coconut jaggery and egg pudding served with a scoop of vanilla ice cream.',
        isVeg: true,
        isBestseller: true,
        category: 'desserts',
      },
      {
        id: 'd10',
        name: 'Goan Kokum Cooler',
        price: 160,
        desc: 'Refreshing sweet-and-sour cooler made with wild kokum extract, roasted cumin, rock salt, and mint.',
        isVeg: true,
        category: 'drinks',
      },
    ],
    reviews: [
      {
        id: 'rev1',
        author: 'Rohan Deshmukh',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150',
        rating: 5,
        date: 'October 24, 2026',
        comment:
          'Hands down the best family dining experience we had in Calangute! The Murgh Malai Tikka melted in our mouths, and the 15% discount pass was honored immediately without questions. Highly recommend for families!',
      },
      {
        id: 'rev2',
        author: 'Pooja Nair',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
        rating: 5,
        date: 'October 18, 2026',
        comment:
          'Super fast table reservation through the app. The Kingfish Rawa Fry was extremely fresh and crispy. Great AC ambience away from the humid heat outside.',
      },
      {
        id: 'rev3',
        author: 'Michael Fernandes',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
        rating: 4,
        date: 'October 12, 2026',
        comment:
          'Very good food quality and generous portions. Kids loved the butter naan and chicken. Parking can get a little tight on Saturday nights, but valet took care of it.',
      },
    ],
  },
  {
    id: 'dropiet',
    name: 'Dropiet Beach Lounge',
    slug: 'dropiet',
    tagline: 'Sunset Oceanfront Cocktails, Woodfired Pizzas & Fresh Catch',
    about:
      'Perched on the shores of Candolim, Dropiet is a chic lifestyle beach lounge blending laid-back coastal aesthetics with vibrant upbeat music. Enjoy handcrafted cocktails, artisanal woodfired sourdough pizzas, and freshly netted prawns with your toes in the sand.',
    category: 'casual',
    categoryLabel: 'Casual Dining',
    cuisine: ['Goan Seafood', 'Continental', 'Craft Cocktails', 'Woodfired Pizza'],
    location: 'Candolim Beach Road, North Goa',
    fullAddress: 'Murrod Vaddo, Near Sea Shell Resort, Candolim, Goa 403515',
    landmark: 'Behind Candolim Beach Car Parking',
    region: 'North Goa',
    rating: 4.8,
    reviewsCount: 1240,
    priceForTwo: '₹1,400',
    priceRange: '₹₹',
    isVeg: false,
    hasNonVeg: true,
    featuredOffer: 'Flat 10% Off',
    couponCode: 'DROPIET10',
    discountPercent: 10,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
    ],
    logoText: 'DROPIET',
    logoBg: 'bg-black text-amber-300',
    openingHours: '11:00 AM – 1:00 AM',
    schedule: {
      Monday: '11:00 AM – 1:00 AM',
      Tuesday: '11:00 AM – 1:00 AM',
      Wednesday: '11:00 AM – 1:00 AM',
      Thursday: '11:00 AM – 1:00 AM',
      Friday: '11:00 AM – 2:00 AM',
      Saturday: '11:00 AM – 2:00 AM',
      Sunday: '11:00 AM – 1:00 AM',
    },
    phone: '+91 832 248 9110',
    whatsapp: '+91 98221 44550',
    popularDishes: ['Butter Garlic Tiger Prawns', 'Goan Fish Curry Rice', 'Truffle Mushroom Pizza'],
    amenities: [
      'Beachfront Ocean View',
      'Live DJ & Sunset Acoustics',
      'Cocktail Bar & Craft Brews',
      'Outdoor Sunbeds & Cabanas',
      'Valet Parking',
      'Card & UPI Accepted',
    ],
    nearbyAttractions: [
      {
        name: 'Aguada Fort & Portuguese Lighthouse',
        distance: '6 minutes drive',
        desc: 'a majestic 17th-century fort overlooking the Arabian Sea and Sinquerim beach.',
      },
      {
        name: 'Candolim Beach Promenade',
        distance: 'Direct access',
        desc: 'a serene golden sand beach perfect for water sports, jet skiing, and watching glorious coastal sunsets.',
      },
      {
        name: 'Sinquerim Water Sports Bay',
        distance: '4 minutes',
        desc: 'renowned for dolphin watching boat trips, parasailing, and speed boating along the coastal headland.',
      },
    ],
    menu: [
      {
        id: 'dp1',
        name: 'Butter Garlic Squid',
        price: 480,
        desc: 'Tender squid rings tossed in golden farm butter, roasted Goa garlic, and spring onions.',
        isVeg: false,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'dp2',
        name: 'Goan Fish Curry Rice',
        price: 420,
        desc: 'Fresh Kingfish steak simmered in stone-ground coconut kokum gravy, served with hot local rice.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'dp3',
        name: 'Woodfired Truffle Mushroom Pizza',
        price: 520,
        desc: 'Wild cremini and button mushrooms, truffle oil glaze, fior di latte mozzarella on 48hr fermented dough.',
        isVeg: true,
        isBestseller: true,
        category: 'mains',
      },
    ],
    reviews: [
      {
        id: 'rev-dp1',
        author: 'Sameer Sen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
        rating: 5,
        date: 'October 26, 2026',
        comment:
          'Incredible oceanfront vibe. The sunset view from the cabanas is unmatched. Food is fresh and drinks are potent. 10/10.',
      },
    ],
  },
  {
    id: '1961',
    name: '1961 Restaurant & Bar',
    slug: '1961',
    tagline: 'Colonial Indo-Portuguese Heritage Dining in Latin Quarter',
    about:
      'Set inside a restored 19th-century Portuguese manor in historic Fontainhas, 1961 pays homage to the liberation year of Goa. Featuring antique tiled flooring, wrought-iron chandeliers, and a cellar of fine Portuguese vintages, it serves time-honored family recipes passed down across generations.',
    category: 'multi',
    categoryLabel: 'Multi Cuisine',
    cuisine: ['Authentic Portuguese', 'Goan Heritage', 'Wine Bar', 'Continental'],
    location: 'Fontainhas, Panaji, Central Goa',
    fullAddress: 'Rua 31 de Janeiro, Fontainhas, Panaji, Goa 403001',
    landmark: 'Near St. Sebastian Chapel',
    region: 'Panaji',
    rating: 4.9,
    reviewsCount: 1890,
    priceForTwo: '₹1,600',
    priceRange: '₹₹',
    isVeg: false,
    hasNonVeg: true,
    featuredOffer: 'Flat 15% Off',
    couponCode: 'HERITAGE15',
    discountPercent: 15,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
    ],
    logoText: '1961',
    logoBg: 'bg-amber-950 text-amber-200',
    openingHours: '12:00 PM – 11:30 PM',
    schedule: {
      Monday: '12:00 PM – 11:30 PM',
      Tuesday: '12:00 PM – 11:30 PM',
      Wednesday: '12:00 PM – 11:30 PM',
      Thursday: '12:00 PM – 11:30 PM',
      Friday: '12:00 PM – 11:30 PM',
      Saturday: '12:00 PM – 11:30 PM',
      Sunday: '12:00 PM – 11:30 PM',
    },
    phone: '+91 832 222 1961',
    whatsapp: '+91 98230 19610',
    popularDishes: ['Chicken Cafreal', 'Pork Vindaloo', 'Pasteis de Nata', 'Serradura'],
    amenities: [
      'Heritage Portuguese Ambiance',
      'Curated Wine Cellar',
      'Air Conditioned Salons',
      'Acoustic Fado Music Evenings',
      'Private Dining Rooms',
      'Cards & UPI Accepted',
    ],
    menu: [
      {
        id: 'h1',
        name: 'Chicken Cafreal',
        price: 460,
        desc: 'Succulent chicken leg braised in fresh coriander, green chili, cinnamon, and toddy vinegar.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'h2',
        name: 'Traditional Pork Vindaloo',
        price: 520,
        desc: 'Classic fiery pork belly stew slow cooked with garlic, ginger, and Kashmiri chili vinegar paste.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'h3',
        name: 'Serradura Heritage Pudding',
        price: 240,
        desc: 'Layered Portuguese sawdust cream dessert with Maria biscuits and condensed cream.',
        isVeg: true,
        isBestseller: true,
        category: 'desserts',
      },
    ],
    reviews: [
      {
        id: 'rev-h1',
        author: 'Anita D’Souza',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150',
        rating: 5,
        date: 'October 21, 2026',
        comment:
          'A true culinary gem in Fontainhas. The ambiance feels like dining in old Lisbon. Cafreal and Serradura were perfection.',
      },
    ],
  },
  {
    id: 'cafe-we',
    name: 'Cafe WE Artisan Bakery',
    slug: 'cafe-we',
    tagline: 'Specialty Arabica Roastery, Sourdoughs & Healthy Brunch Bowls',
    about:
      'Tucked under whispering coconut palms in Anjuna, Cafe WE is a tranquil sanctuary for specialty coffee lovers and health-conscious foodies. Everything from their 48-hour sourdough loaves to almond milk is crafted in-house daily.',
    category: 'cafe',
    categoryLabel: 'Casual Dining',
    cuisine: ['Artisanal Coffee', 'Sourdough & Bagels', 'Health Bowls', 'Bakery'],
    location: 'Anjuna Flea Market Road, North Goa',
    fullAddress: 'House 812, DeMello Vaddo, Anjuna, Goa 403509',
    landmark: 'Near Anjuna Flea Market Grounds',
    region: 'North Goa',
    rating: 4.9,
    reviewsCount: 1420,
    priceForTwo: '₹850',
    priceRange: '₹',
    isVeg: true,
    hasNonVeg: true,
    featuredOffer: 'Flat 20% Off',
    couponCode: 'CAFEWE20',
    discountPercent: 20,
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
    ],
    logoText: 'CAFE WE',
    logoBg: 'bg-zinc-900 text-stone-200',
    openingHours: '8:00 AM – 8:00 PM',
    schedule: {
      Monday: '8:00 AM – 8:00 PM',
      Tuesday: '8:00 AM – 8:00 PM',
      Wednesday: '8:00 AM – 8:00 PM',
      Thursday: '8:00 AM – 8:00 PM',
      Friday: '8:00 AM – 8:00 PM',
      Saturday: '8:00 AM – 8:30 PM',
      Sunday: '8:00 AM – 8:30 PM',
    },
    phone: '+91 98231 09876',
    whatsapp: '+91 98231 09876',
    popularDishes: ['Avocado Sourdough Toast', 'Iced Coconut Americano', 'Acai Berry Bowl'],
    amenities: [
      'Tropical Garden Seating',
      'Pet Friendly',
      'Specialty Coffee Brew Bar',
      'Work-Friendly High Speed Wi-Fi',
      'Vegan & Gluten-Free Options',
      'Outdoor Bicycle Parking',
    ],
    menu: [
      {
        id: 'cw1',
        name: 'Smashed Avo & Danish Feta Toast',
        price: 360,
        desc: 'Hass avocado, crumbled feta, chili flakes, pomegranate pearls on toasted artisan sourdough.',
        isVeg: true,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'cw2',
        name: 'Tropical Acai Smoothie Bowl',
        price: 390,
        desc: 'Organic Amazonian acai topped with coconut flakes, chia seeds, and Goan mango slices.',
        isVeg: true,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'cw3',
        name: 'Cold Brew Coconut Latte',
        price: 220,
        desc: '18-hour cold steeped Arabica poured over freshly extracted tender coconut water milk.',
        isVeg: true,
        category: 'drinks',
      },
    ],
    reviews: [
      {
        id: 'rev-cw1',
        author: 'Elena Rostova',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150',
        rating: 5,
        date: 'October 25, 2026',
        comment: 'Best brunch spot in Goa! The sourdough is crunchy and sourdough croissants are heavenly.',
      },
    ],
  },
  {
    id: 'blue-heaven',
    name: 'Blue Heaven Sunset Shack & Bar',
    slug: 'blue-heaven',
    tagline: 'Authentic Goan Seafood & Sundowners Right on Baga Shoreline',
    about:
      'Blue Heaven brings classic beach shack hospitality right where the waves crash on Baga Beach. Enjoy freshly caught kingfish, butter garlic tiger prawns, crab xec xec, and ice-cold beers under bamboo shacks with sea breeze.',
    category: 'shack',
    categoryLabel: 'Beach Shacks',
    cuisine: ['Goan Seafood', 'Chilled Beers', 'BBQ Grills', 'Continental'],
    location: 'Baga Beach Shoreline, North Goa',
    fullAddress: 'Tito’s Lane Beachfront, Baga, Goa 403516',
    landmark: 'Right in front of Baga Lifeguard Tower 2',
    region: 'North Goa',
    rating: 4.7,
    reviewsCount: 2310,
    priceForTwo: '₹1,200',
    priceRange: '₹₹',
    isVeg: false,
    hasNonVeg: true,
    featuredOffer: 'Flat 10% Off',
    couponCode: 'SHACK10',
    discountPercent: 10,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
    ],
    logoText: 'BLUE HEAVEN',
    logoBg: 'bg-sky-900 text-sky-200',
    openingHours: '9:00 AM – 2:00 AM',
    schedule: {
      Monday: '9:00 AM – 2:00 AM',
      Tuesday: '9:00 AM – 2:00 AM',
      Wednesday: '9:00 AM – 2:00 AM',
      Thursday: '9:00 AM – 2:00 AM',
      Friday: '9:00 AM – 3:00 AM',
      Saturday: '9:00 AM – 3:00 AM',
      Sunday: '9:00 AM – 2:00 AM',
    },
    phone: '+91 832 227 6789',
    whatsapp: '+91 98221 34567',
    popularDishes: ['Crab Xec Xec', 'Tandoori Pomfret', 'Feni Cocktails'],
    amenities: [
      'Direct Sand Frontage',
      'Beach Sunbeds with Umbrellas',
      'Candlelight Dinner by Waves',
      'Live Tandoor & Charcoal BBQ',
      'Fresh Day Catch Display',
      'UPI & Cards Accepted',
    ],
    menu: [
      {
        id: 'bh1',
        name: 'Crab Xec Xec',
        price: 650,
        desc: 'Fresh sea mud crab tossed in thick roasted coconut gravy with roasted coriander and star anise.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'bh2',
        name: 'Tandoori Whole Pomfret',
        price: 580,
        desc: 'Whole silver pomfret marinated in curd and yellow chilies, roasted in earthen pot.',
        isVeg: false,
        isBestseller: true,
        category: 'tandoor',
      },
    ],
    reviews: [
      {
        id: 'rev-bh1',
        author: 'Karan Mehra',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
        rating: 5,
        date: 'October 27, 2026',
        comment: 'Candlelight dinner right beside the crashing waves was unforgettable. Service was warm.',
      },
    ],
  },
  {
    id: 'kolliste',
    name: 'Kolliste Coastal Kitchen',
    slug: 'kolliste',
    tagline: 'Pure Konkan Heritage, Claypot Thalis & Fresh Catch',
    about:
      'Perched on the scenic cliffs above Small Vagator, Kolliste specializes in authentic ancestral Goan Hindu and Christian home cooking. From stone-ground Tisreo Sukka (clams) to aromatic Sol Kadhi and fish curry thalis.',
    category: 'multi',
    categoryLabel: 'Multi Cuisine',
    cuisine: ['Traditional Goan', 'Konkan Thalis', 'Seafood', 'Coastal'],
    location: 'Ozran Beach Road, Small Vagator, North Goa',
    fullAddress: 'Survey 142/3, Ozran Cliff Road, Vagator, Goa 403509',
    landmark: 'Near Vagator Helipad',
    region: 'North Goa',
    rating: 4.8,
    reviewsCount: 1650,
    priceForTwo: '₹1,300',
    priceRange: '₹₹',
    isVeg: false,
    hasNonVeg: true,
    featuredOffer: 'Flat 15% Off',
    couponCode: 'KOLLISTE15',
    discountPercent: 15,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800',
      'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800',
    ],
    logoText: 'Kolliste',
    logoBg: 'bg-emerald-950 text-amber-300',
    openingHours: '12:00 PM – 11:00 PM',
    schedule: {
      Monday: '12:00 PM – 11:00 PM',
      Tuesday: '12:00 PM – 11:00 PM',
      Wednesday: '12:00 PM – 11:00 PM',
      Thursday: '12:00 PM – 11:00 PM',
      Friday: '12:00 PM – 11:30 PM',
      Saturday: '12:00 PM – 11:30 PM',
      Sunday: '12:00 PM – 11:00 PM',
    },
    phone: '+91 97654 32109',
    whatsapp: '+91 97654 32109',
    popularDishes: ['Special Seafood Thali', 'Prawn Balchão', 'Tisreo Sukka', 'Sol Kadhi'],
    amenities: [
      'Vagator Cliff & Sunset View',
      'Traditional Earthenware Serving',
      'Garden Shaded Seating',
      'Full Bar Available',
      'Free Parking',
      'Cards & UPI Accepted',
    ],
    menu: [
      {
        id: 'kl1',
        name: 'Grand Goan Seafood Thali',
        price: 480,
        desc: 'Surmai Fry, Prawn Curry, Clams Sukka, Kismoor dry fish salad, Sol Kadhi, Rice & warm Poee.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'kl2',
        name: 'Prawn Balchão with Poee',
        price: 460,
        desc: 'Spicy, tangy prawn pickle preserved in palm feni vinegar and Kashmiri chilies.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'kl3',
        name: 'Mushroom & Green Pea Xacuti',
        price: 340,
        desc: 'Locally grown button mushrooms cooked in toasted coconut and star anise gravy.',
        isVeg: true,
        category: 'goan',
      },
    ],
    reviews: [
      {
        id: 'rev-kl1',
        author: 'Vinay Kamat',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
        rating: 5,
        date: 'October 23, 2026',
        comment: 'Authentic Goan food like my grandma used to make. The Tisreo Sukka and Sol Kadhi are top tier.',
      },
    ],
  },
  {
    id: 'navtara',
    name: 'Navtara Pure Vegetarian',
    slug: 'navtara',
    tagline: 'Goa’s Trusted Pure Vegetarian Restaurant Chain',
    about:
      'Navtara is Goa’s premier 100% pure vegetarian family dining chain. Offering crispy South Indian dosas, rich North Indian paneer curries, Jain preparations, and freshly brewed filter coffee in a hygienic, modern air-conditioned setting.',
    category: 'veg',
    categoryLabel: 'Pure Vegetarian',
    cuisine: ['South Indian', 'North Indian Thalis', 'Pure Veg Snacks', 'Chinese'],
    location: '18th June Road, Panaji, Central Goa',
    fullAddress: 'Municipal Market Building, 18th June Road, Panaji, Goa 403001',
    landmark: 'Opposite Bombay Bazaar',
    region: 'Panaji',
    rating: 4.6,
    reviewsCount: 3100,
    priceForTwo: '₹600',
    priceRange: '₹',
    isVeg: true,
    hasNonVeg: false,
    featuredOffer: 'Flat 10% Off',
    couponCode: 'VEG10',
    discountPercent: 10,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
    ],
    logoText: 'NAVTARA',
    logoBg: 'bg-green-800 text-white',
    openingHours: '7:30 AM – 11:00 PM',
    schedule: {
      Monday: '7:30 AM – 11:00 PM',
      Tuesday: '7:30 AM – 11:00 PM',
      Wednesday: '7:30 AM – 11:00 PM',
      Thursday: '7:30 AM – 11:00 PM',
      Friday: '7:30 AM – 11:00 PM',
      Saturday: '7:30 AM – 11:00 PM',
      Sunday: '7:30 AM – 11:00 PM',
    },
    phone: '+91 832 242 1100',
    whatsapp: '+91 98221 00110',
    popularDishes: ['Butter Masala Dosa', 'Executive Veg Thali', 'Paneer Tikka Lababdar', 'Filter Coffee'],
    amenities: [
      '100% Pure Vegetarian Kitchen',
      'Jain Food Options Available',
      'Air Conditioned Seating',
      'Takeaway & Express Counters',
      'Cards & UPI Accepted',
      'Central Panaji Location',
    ],
    menu: [
      {
        id: 'nv1',
        name: 'Special Butter Masala Dosa',
        price: 160,
        desc: 'Crisp golden crepe made from fermented rice batter, spiced potato mash filling, served with 3 chutneys & sambar.',
        isVeg: true,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'nv2',
        name: 'Executive Pure Veg Thali',
        price: 240,
        desc: 'Paneer butter masala, seasonal veg sabzi, dal tadka, jeera rice, 2 hot rotis, sweet dessert, roasted papad.',
        isVeg: true,
        isBestseller: true,
        category: 'mains',
      },
      {
        id: 'nv3',
        name: 'South Indian Filter Kappi',
        price: 60,
        desc: 'Traditional chicory Arabica decoction frothed in stainless steel dabara set.',
        isVeg: true,
        category: 'drinks',
      },
    ],
    reviews: [
      {
        id: 'rev-nv1',
        author: 'Suresh Patel',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
        rating: 5,
        date: 'October 19, 2026',
        comment: 'A relief for pure vegetarians in Goa. Crispy dosas and very clean kitchen.',
      },
    ],
  },
  {
    id: 'pousada-by-the-beach',
    name: 'Pousada By The Beach',
    slug: 'pousada-by-the-beach',
    tagline: 'Heritage Goan Seafood & Portuguese Legacy Dining',
    about:
      'Pousada By The Beach is a celebrated heritage restaurant in South Goa that captures the timeless flavors of old Goa. Set in a beautifully restored Portuguese-era home amid swaying palms, it serves exquisite Goan seafood preparations, traditional Portuguese dishes, and a curated Feni cocktail menu. The enchanting garden seating and candlelit interiors make it a favourite for romantic dinners and family celebrations alike.',
    category: 'multi',
    categoryLabel: 'Multi Cuisine',
    cuisine: ['Goan Seafood', 'Portuguese Heritage', 'Feni Cocktails'],
    location: 'Colva Beach Road, South Goa',
    fullAddress: 'Pousada By The Beach, Colva Beach Road, Near St. Anthony Church, Colva, South Goa 403708',
    landmark: 'Near Colva Beach Main Road',
    region: 'South Goa',
    rating: 4.8,
    reviewsCount: 1650,
    priceForTwo: '₹2,200',
    priceRange: '₹₹₹',
    isVeg: false,
    hasNonVeg: true,
    featuredOffer: 'Flat 12% Off',
    couponCode: 'POUSADA12',
    discountPercent: 12,
    image: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?q=80&w=800',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800',
    ],
    logoText: 'POUSADA',
    logoBg: 'bg-teal-950 text-amber-200',
    openingHours: '11:00 AM – 10:00 PM',
    schedule: {
      Monday: '11:00 AM – 10:00 PM',
      Tuesday: '11:00 AM – 10:00 PM',
      Wednesday: 'Closed',
      Thursday: '11:00 AM – 10:00 PM',
      Friday: '11:00 AM – 10:30 PM',
      Saturday: '11:00 AM – 10:30 PM',
      Sunday: '11:00 AM – 10:00 PM',
    },
    phone: '+91 99222 22533',
    whatsapp: '+919922222533',
    popularDishes: ['Grilled Red Snapper', 'Stuffed Squid', 'Feni Sangria'],
    amenities: [
      'Garden Seating', 'Candlelit Tables', 'Sea View Terrace', 'AC Indoor Hall',
      'Feni Bar', 'Parking', 'Live Goan Music (Fri–Sat)', 'Accepts Cards',
    ],
    menu: [
      {
        id: 'pb1',
        name: 'Whole Grilled Red Snapper',
        price: 850,
        desc: 'Fresh day catch grilled over charcoal with butter, lemon, and mild Goan coastal herbs.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'pb2',
        name: 'Prawn Stuffed Calamari',
        price: 620,
        desc: 'Baby squid tubes filled with spiced prawn mousse in a light coastal tomato reduction.',
        isVeg: false,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'pb3',
        name: 'Feni Sangria Jug (500ml)',
        price: 480,
        desc: 'House Feni blended with fresh Goan cashew wine, orange, mango, and berries.',
        isVeg: true,
        category: 'drinks',
      },
      {
        id: 'pb4',
        name: 'Vegetable Caldinho',
        price: 380,
        desc: 'Mild, fragrant vegetable stew with coconut milk, whole cumin, and green chilies.',
        isVeg: true,
        category: 'mains',
      },
      {
        id: 'pb5',
        name: 'Bebinca & Dodol Tasting Platter',
        price: 310,
        desc: 'Traditional coconut jaggery dodol halwa and classic seven-layer Goan egg pudding.',
        isVeg: true,
        category: 'desserts',
      },
    ],
    reviews: [
      {
        id: 'rev-pb1',
        author: 'Ananya Krishnan',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
        rating: 5,
        date: 'October 20, 2026',
        comment: 'Absolutely magical dining experience. The garden setting under palm trees with live Goan music was unforgettable. The Stuffed Calamari is a must-try!',
      },
      {
        id: 'rev-pb2',
        author: 'Rajan Menon',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
        rating: 4,
        date: 'October 10, 2026',
        comment: 'Beautiful ambiance and great seafood. Service was attentive. Slightly pricey but worth every rupee for a special occasion.',
      },
    ],
  },
  {
    id: 'gunpowder',
    name: 'Gunpowder South Indian Bistro',
    slug: 'gunpowder',
    tagline: 'Bold Kerala Coastal Flavors & Andhra Spice Kitchen',
    about:
      "Gunpowder is one of North Goa's most celebrated restaurant exports, bringing authentic South Indian coastal cuisine to the beach state with incredible finesse. Tucked into the leafy, boutique village of Assagao, it is the go-to for Kerala-style beef fry, Malabar prawn curries, crispy appams, and expertly crafted craft cocktails. With its rustic chic interiors and legendary weekday lunch crowds, Gunpowder is a Goa institution that every serious food lover must visit.",
    category: 'casual',
    categoryLabel: 'Casual Dining',
    cuisine: ['Kerala Coastal', 'Andhra Spice', 'Craft Cocktails'],
    location: 'Saunto Vaddo, Assagao, North Goa',
    fullAddress: 'H. No. 103, Saunto Vaddo, Assagao, Bardez, North Goa 403507',
    landmark: 'Near Assagao Village Circle',
    region: 'North Goa',
    rating: 4.9,
    reviewsCount: 2840,
    priceForTwo: '₹1,500',
    priceRange: '₹₹',
    isVeg: false,
    hasNonVeg: true,
    featuredOffer: 'Flat 10% Off',
    couponCode: 'GUNPOW10',
    discountPercent: 10,
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800',
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800',
      'https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=800',
      'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800',
    ],
    logoText: 'GUNPOWDER',
    logoBg: 'bg-red-950 text-amber-300',
    openingHours: '12:00 PM – 11:00 PM',
    schedule: {
      Monday: '12:00 PM – 11:00 PM',
      Tuesday: '12:00 PM – 11:00 PM',
      Wednesday: '12:00 PM – 11:00 PM',
      Thursday: '12:00 PM – 11:00 PM',
      Friday: '12:00 PM – 11:30 PM',
      Saturday: '12:00 PM – 11:30 PM',
      Sunday: '12:00 PM – 10:30 PM',
    },
    phone: '+91 832 226 8222',
    whatsapp: '+918322268222',
    popularDishes: ['Kerala Beef Fry', 'Appam & Egg Roast', 'Malabar Parotta'],
    amenities: [
      'Open Garden Seating', 'AC Indoor Dining', 'Full Bar', 'Craft Cocktails',
      'Parking Available', 'Accepts Cards', 'Valet Available', 'Live DJ (Sat)',
    ],
    menu: [
      {
        id: 'gp1',
        name: 'Kerala Tenderloin Fry',
        price: 460,
        desc: 'Spiced tender beef slow roasted with coconut slivers, curry leaves, black pepper, and shallots.',
        isVeg: false,
        isBestseller: true,
        category: 'starters',
      },
      {
        id: 'gp2',
        name: 'Malabar Prawn Curry',
        price: 540,
        desc: 'Jumbo tiger prawns in green raw mango and rich coconut milk gravy, served with Malabar rice.',
        isVeg: false,
        isBestseller: true,
        category: 'goan',
      },
      {
        id: 'gp3',
        name: 'Madras Kadai Paneer',
        price: 380,
        desc: 'Cottage cheese with freshly crushed coriander seeds, dry red Kashmiri chilies and bell peppers.',
        isVeg: true,
        category: 'mains',
      },
      {
        id: 'gp4',
        name: 'Fluffy Hot Appams (2 pcs)',
        price: 110,
        desc: 'Fermented rice and coconut milk hoppers with lacy crisp borders. Best with egg roast.',
        isVeg: true,
        category: 'mains',
      },
      {
        id: 'gp5',
        name: 'Gunpowder Craft Gin Cocktail',
        price: 380,
        desc: 'House gin infused with Goan kokum, curry leaf, and Andhra pepper. The signature sundowner.',
        isVeg: true,
        category: 'drinks',
      },
    ],
    reviews: [
      {
        id: 'rev-gp1',
        author: 'Preethi Nair',
        avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=150',
        rating: 5,
        date: 'October 22, 2026',
        comment: "Best South Indian food I've had outside Kerala. The Malabar Prawn Curry and Appams are a combination made in heaven. Already planning my next visit.",
      },
      {
        id: 'rev-gp2',
        author: 'Deepak Shetty',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150',
        rating: 5,
        date: 'October 15, 2026',
        comment: 'Gunpowder is legendary for a reason. The Tenderloin Fry alone is worth the trip to Assagao. Craft cocktails are equally brilliant.',
      },
    ],
  },
]

export function getRestaurantById(id: string): RestaurantDetail | undefined {
  const normalized = id.toLowerCase().replace(/['\s]/g, '-')
  return (
    RESTAURANTS_DATA.find((r) => r.id === id || r.slug === id) ||
    RESTAURANTS_DATA.find((r) => r.id.includes(normalized) || normalized.includes(r.id)) ||
    RESTAURANTS_DATA[0]
  )
}

export type RestaurantVibeType =
  | 'High-Energy Party'
  | 'Chill Acoustic Lounge'
  | 'Candlelight Romantic'
  | 'Family & Kids-Friendly'

export interface RestaurantEnrichment {
  vibe: RestaurantVibeType
  soundLevelDb: number
  trustScore: number
  spamFilteredCount: number
  fssaiLicense: string
  isVerified: boolean
  hasLuggageCloakroom: boolean
  cloakroomLockers: number
  hasScooterParking: boolean
  scooterParkingBays: number
  acceptsEcoVoucher: boolean
  lat: number
  lng: number
}

const ENRICHMENT_MAP: Record<string, RestaurantEnrichment> = {
  'mos-cafe-panjim-goa': {
    vibe: 'Chill Acoustic Lounge',
    soundLevelDb: 54,
    trustScore: 98,
    spamFilteredCount: 11,
    fssaiLicense: '10624001000482',
    isVerified: true,
    hasLuggageCloakroom: true,
    cloakroomLockers: 8,
    hasScooterParking: true,
    scooterParkingBays: 14,
    acceptsEcoVoucher: true,
    lat: 15.4989,
    lng: 73.8312,
  },
  'dropiet': {
    vibe: 'High-Energy Party',
    soundLevelDb: 84,
    trustScore: 95,
    spamFilteredCount: 19,
    fssaiLicense: '10624001001129',
    isVerified: true,
    hasLuggageCloakroom: true,
    cloakroomLockers: 16,
    hasScooterParking: true,
    scooterParkingBays: 30,
    acceptsEcoVoucher: true,
    lat: 15.5181,
    lng: 73.7626,
  },
  'fortunes-feast': {
    vibe: 'Family & Kids-Friendly',
    soundLevelDb: 58,
    trustScore: 97,
    spamFilteredCount: 8,
    fssaiLicense: '10624001002310',
    isVerified: true,
    hasLuggageCloakroom: false,
    cloakroomLockers: 0,
    hasScooterParking: true,
    scooterParkingBays: 20,
    acceptsEcoVoucher: true,
    lat: 15.4922,
    lng: 73.8278,
  },
  '1961-fontainhas': {
    vibe: 'Candlelight Romantic',
    soundLevelDb: 48,
    trustScore: 99,
    spamFilteredCount: 6,
    fssaiLicense: '10624001003194',
    isVerified: true,
    hasLuggageCloakroom: true,
    cloakroomLockers: 6,
    hasScooterParking: true,
    scooterParkingBays: 10,
    acceptsEcoVoucher: true,
    lat: 15.4976,
    lng: 73.8325,
  },
  'curlies-anjuna': {
    vibe: 'High-Energy Party',
    soundLevelDb: 89,
    trustScore: 93,
    spamFilteredCount: 34,
    fssaiLicense: '10624001004501',
    isVerified: true,
    hasLuggageCloakroom: true,
    cloakroomLockers: 22,
    hasScooterParking: true,
    scooterParkingBays: 45,
    acceptsEcoVoucher: true,
    lat: 15.5731,
    lng: 73.7402,
  },
}

export function getRestaurantEnrichment(
  id: string,
  category?: string
): RestaurantEnrichment {
  const key = id.toLowerCase()
  for (const [k, val] of Object.entries(ENRICHMENT_MAP)) {
    if (key.includes(k) || k.includes(key)) return val
  }

  // Deterministic fallback based on category
  if (category === 'shack') {
    return {
      vibe: 'High-Energy Party',
      soundLevelDb: 82,
      trustScore: 94,
      spamFilteredCount: 14,
      fssaiLicense: '10624001005892',
      isVerified: true,
      hasLuggageCloakroom: true,
      cloakroomLockers: 14,
      hasScooterParking: true,
      scooterParkingBays: 28,
      acceptsEcoVoucher: true,
      lat: 15.5553,
      lng: 73.7517,
    }
  }
  if (category === 'fine') {
    return {
      vibe: 'Candlelight Romantic',
      soundLevelDb: 49,
      trustScore: 98,
      spamFilteredCount: 7,
      fssaiLicense: '10624001006411',
      isVerified: true,
      hasLuggageCloakroom: true,
      cloakroomLockers: 10,
      hasScooterParking: true,
      scooterParkingBays: 18,
      acceptsEcoVoucher: true,
      lat: 15.5912,
      lng: 73.7691,
    }
  }
  if (category === 'cafe') {
    return {
      vibe: 'Chill Acoustic Lounge',
      soundLevelDb: 55,
      trustScore: 97,
      spamFilteredCount: 9,
      fssaiLicense: '10624001007203',
      isVerified: true,
      hasLuggageCloakroom: true,
      cloakroomLockers: 8,
      hasScooterParking: true,
      scooterParkingBays: 12,
      acceptsEcoVoucher: true,
      lat: 15.5889,
      lng: 73.7673,
    }
  }
  return {
    vibe: 'Family & Kids-Friendly',
    soundLevelDb: 60,
    trustScore: 96,
    spamFilteredCount: 12,
    fssaiLicense: '10624001008155',
    isVerified: true,
    hasLuggageCloakroom: false,
    cloakroomLockers: 0,
    hasScooterParking: true,
    scooterParkingBays: 16,
    acceptsEcoVoucher: true,
    lat: 15.4909,
    lng: 73.8278,
  }
}


