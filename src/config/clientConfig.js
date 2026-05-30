// ================================================================
// CLIENT CONFIG — Edit this file to customize for each property
// ================================================================
// This is the single source of truth for the welcome guidebook.
// Hosts (or their developers) update this file to personalize
// the app for each vacation rental property.
// ================================================================

export const clientConfig = {

  // --- PROPERTY INFO ---
  // The name shown at the top of the welcome screen
  propertyName: "The Cozy Garden Cottage",
  // Describes the type of listing
  propertyType: "Entire Cottage",   // "Entire Home", "Private Room", etc.
  // Main welcome headline — swap [Guest Name] with actual name if known
  welcomeMessage: "Welcome, My Guest! 🏡✨",
  // Subheadline shown below the welcome message
  welcomeSubtitle: "Your stay is confirmed—now let's make it smooth and special.",

  // --- COLORS ---
  // Change these to match your brand or property aesthetic
  colors: {
    primary: "#2E7D52",        // forest green — main brand color (tabs, buttons, headers)
    primaryDark: "#1B5E3B",    // darker shade for pressed states
    secondary: "#F5A623",      // warm amber — accent highlights
    background: "#FAFAF8",     // warm off-white screen background
    cardBg: "#FFFFFF",         // card / surface background
    text: "#2C2C2C",           // primary text color
    textLight: "#6B6B6B",      // secondary / muted text color
    accent: "#E8F5EE",         // very light green for subtle section backgrounds
    border: "#E0E0DC",         // card borders and dividers
  },

  // --- HERO IMAGE ---
  // To add a real photo: place cover.jpg in assets/ then set:
  //   heroImage: require('../../assets/cover.jpg')
  // Leave as null to use the warm gradient fallback
  heroImage: null,

  // --- HOST INFO ---
  host: {
    name: "Sarah & Mike",
    bio: "We love hosting and want your stay to be absolutely perfect. Don't hesitate to reach out!",
    phone: "+1 (555) 123-4567",       // displayed as-is
    whatsapp: "+15551234567",          // digits only — used to build the WhatsApp deep link
    email: "host@email.com",
    // To show a host photo: place host.jpg in assets/ then set:
    //   photo: require('../../assets/host.jpg')
    photo: null,
  },

  // --- GUEST STAY ---
  checkIn: "3:00 PM",
  checkOut: "11:00 AM",
  address: "123 Garden Lane, Austin, TX 78701",
  // Used for the "Get Directions" link from the address
  mapUrl: "https://maps.google.com/?q=123+Garden+Lane+Austin+TX",

  // --- HOUSE GUIDE ---

  // WiFi credentials — shown in a tappable card that copies password to clipboard
  wifi: {
    network: "CottagePlusGuests",
    password: "Welcome2025!",
  },

  // Step-by-step arrival instructions
  checkInInstructions: [
    "Use door code: 4821# to enter the front gate",
    "The key lockbox is to the right of the front door, code: 7734",
    "Parking is available in the driveway (2 cars max)",
    "Please check in after 3:00 PM so we can prepare the space",
  ],

  // Departure checklist for guests
  checkOutInstructions: [
    "Check-out is by 11:00 AM",
    "Please start the dishwasher with any used dishes",
    "Place used towels on the bathroom floor",
    "Ensure all windows and doors are locked",
    "Leave the key in the lockbox and scramble the code",
  ],

  // Property rules guests must follow
  houseRules: [
    "No smoking indoors (outdoor smoking area available)",
    "No pets allowed",
    "Maximum 4 guests",
    "Quiet hours: 10 PM – 8 AM",
    "No parties or events",
    "Please treat our home as your own!",
  ],

  // Instructions for appliances guests may not know how to use
  appliances: [
    {
      name: "Smart TV",
      instructions: "Press power on the remote, select your streaming app. Netflix login: guest@email.com / GuestPass123",
    },
    {
      name: "Washer & Dryer",
      instructions: "Washer is in the laundry room. Use pods in the drum. Dryer setting: Normal.",
    },
    {
      name: "Espresso Machine",
      instructions: "Pods are in the top drawer. Place pod, add water to tank, press the cup button.",
    },
    {
      name: "Air Conditioning",
      instructions: "Thermostat is in the hallway. Recommended temp: 72°F. Please turn off when leaving.",
    },
  ],

  // Emergency and important phone numbers — shown with tap-to-call buttons
  emergencyContacts: [
    { label: "Host (Sarah)", phone: "+15551234567" },
    { label: "Emergency Services", phone: "911" },
    { label: "Nearest Hospital", phone: "+15559876543" },
  ],

  // --- AMENITIES ---
  // Each amenity needs: icon (Ionicons name), label, category
  // Categories group the amenities under headings on the Amenities screen
  amenities: [
    // Bedroom
    { icon: "bed", label: "King Bed", category: "Bedroom" },
    { icon: "eye-off", label: "Blackout Curtains", category: "Bedroom" },
    // Bathroom
    { icon: "water", label: "Hot Tub", category: "Bathroom" },
    { icon: "flask", label: "Toiletries", category: "Bathroom" },
    // Kitchen
    { icon: "cafe", label: "Coffee Maker", category: "Kitchen" },
    { icon: "restaurant", label: "Full Kitchen", category: "Kitchen" },
    // Entertainment
    { icon: "tv", label: "Smart TV", category: "Entertainment" },
    { icon: "wifi", label: "Fast WiFi", category: "Entertainment" },
    // Outdoor
    { icon: "sunny", label: "Patio/Deck", category: "Outdoor" },
    { icon: "car", label: "Free Parking", category: "Outdoor" },
    // Special Features
    { icon: "star", label: "Self Check-in", category: "Special" },
    { icon: "paw", label: "Pet Friendly", category: "Special" },
  ],

  // --- LOCAL GUIDE ---

  // Short curated highlights written by the host
  hostTopPicks: [
    "Grab coffee at Blue Morning Cafe — best latte in town!",
    "Walk the Riverside Trail at sunset — only 5 min away",
    "Visit the Saturday Farmers Market (8am-1pm)",
  ],

  // Nearby dining options
  // mapUrl: paste a Google Maps short link, or leave "" to hide the button
  restaurants: [
    { name: "Blue Morning Cafe", cuisine: "Coffee & Brunch", distance: "0.3 mi", mapUrl: "" },
    { name: "Rosie's Kitchen", cuisine: "American Comfort Food", distance: "0.5 mi", mapUrl: "" },
    { name: "Sakura Garden", cuisine: "Japanese", distance: "0.8 mi", mapUrl: "" },
    { name: "La Piazza", cuisine: "Italian", distance: "1.2 mi", mapUrl: "" },
  ],

  // Local activities and attractions
  thingsToDo: [
    {
      name: "Riverside Nature Trail",
      description: "Scenic 3-mile walking/biking trail along the river. Dogs welcome!",
      distance: "0.4 mi",
      mapUrl: "",
    },
    {
      name: "Downtown Arts District",
      description: "Galleries, boutiques, and live music on weekends.",
      distance: "1.5 mi",
      mapUrl: "",
    },
    {
      name: "City Museum",
      description: "Interactive exhibits for all ages. Open Tue-Sun 10am-5pm.",
      distance: "2 mi",
      mapUrl: "",
    },
  ],

  // Nearby grocery stores and pharmacies
  groceries: [
    { name: "Whole Foods Market", distance: "0.7 mi", mapUrl: "" },
    { name: "CVS Pharmacy", distance: "0.2 mi", mapUrl: "" },
  ],

  // Text tips about getting around
  transportationTips: [
    "Uber/Lyft are readily available in this area",
    "City bus stop is 2 blocks north on Main St",
    "Bike rental available at the Riverside Trail entrance",
    "Airport is approximately 20 minutes by car",
  ],

  // --- REVIEWS ---
  // Links guests can tap to leave a review after their stay
  // url: paste the direct review link, or leave "" to hide the button
  reviewLinks: [
    { platform: "Airbnb", url: "", icon: "home" },
    { platform: "Google", url: "", icon: "search" },
  ],
};
