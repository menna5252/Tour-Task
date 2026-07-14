const tours = [
  {
    name: "Pyramids of Giza",
    desc: "One of the most iconic ancient wonders in the world, offering a breathtaking journey into Egypt's pharaonic history with massive pyramids, desert landscapes, and unforgettable cultural experiences.",
    imageSrc: "./img/pyramids.jpg",
    rating: 4.9,
    reviews: 892,
    region: "Egypt",
    visitTime: "2-4 hours",
    ticketPrice: "250 EGP",
    extendedTour: true,
    highlights: [
      "The Great Pyramid of Khufu",
      "Panoramic Desert Views",
      "Camel Riding Experience",
      "Solar Boat Museum"
    ],
    instructions: [
      "Arrive early to avoid crowds and heat.",
      "Carry a bottle of water and sunglasses.",
      "Explore the panoramic view point for photos.",
      "Consider renting a guide for historical facts."
    ],
    info: {
      location: "Giza Plateau, Cairo, Egypt",
      builtYear: "2560 BC",
      famousFor: "Largest pyramid in the world"
    },
    travelTips: [
      "Wear comfortable shoes.",
      "Beware of local vendors pushing souvenirs!",
      "Book tickets online if possible."
    ]
  },
  {
    name: "Eiffel Tower",
    desc: "A global cultural icon of France and one of the most visited monuments in the world, offering spectacular views of Paris.",
    imageSrc: "./img/eiffel tower.avif",
    rating: 4.8,
    reviews: 1254,
    region: "France",
    visitTime: "1-3 hours",
    ticketPrice: "28 EUR",
    extendedTour: true,
    highlights: [
      "Summit Observation Deck",
      "Seine River Views",
      "Champ-de-Mars Park"
    ],
    instructions: [
      "Book summit tickets in advance.",
      "Try visiting during sunset.",
      "Keep your belongings secure in crowded areas."
    ],
    info: {
      location: "Paris, France",
      builtYear: "1889",
      famousFor: "Iconic iron structure & romantic skyline views"
    },
    travelTips: [
      "Use public transport to reach the tower.",
      "Avoid peak hours for faster entry."
    ]
  },
  {
    name: "Great Wall of China",
    desc: "A historic defense system winding across mountains and deserts, offering breathtaking scenery and deep cultural history.",
    imageSrc: "./img/great-wall-of-china.avif",
    rating: 4.9,
    reviews: 980,
    region: "China",
    visitTime: "3-6 hours",
    ticketPrice: "60 CNY",
    extendedTour: true,
    highlights: [
      "Mutianyu Section",
      "Watchtowers",
      "Mountain Views"
    ],
    instructions: [
      "Wear comfortable hiking shoes.",
      "Carry enough drinking water.",
      "Consider taking the cable car for easier access."
    ],
    info: {
      location: "Beijing, China",
      builtYear: "700 BC",
      famousFor: "Longest man-made structure in the world"
    },
    travelTips: [
      "Avoid weekends due to large crowds.",
      "Weather can change quickly — bring light layers."
    ]
  },
  {
    name: "The Colosseum",
    desc: "An ancient amphitheater where gladiatorial battles once energized massive Roman crowds, showcasing brilliant architecture.",
    imageSrc: "./img/Colosseo_2020.jpg.webp",
    rating: 4.7,
    reviews: 760,
    region: "Italy",
    visitTime: "1-2 hours",
    ticketPrice: "18 EUR",
    extendedTour: false,
    highlights: [
      "Arena Floor",
      "Underground Chambers",
      "Outer Arches"
    ],
    instructions: [
      "Arrive early for faster entry.",
      "Hire a guide to fully appreciate the history.",
      "Bring a hat during summer — limited shade."
    ],
    info: {
      location: "Rome, Italy",
      builtYear: "70 AD",
      famousFor: "Gladiator battles & ancient Roman engineering"
    },
    travelTips: [
      "Buy combined tickets including the Roman Forum.",
      "Beware of street scams around the entrance."
    ]
  },
  {
    name: "Burj Khalifa",
    desc: "The tallest building in the world with incredible 360° views of Dubai’s skyline and luxury experiences.",
    imageSrc: "./img/BURJ-KHALIFE-Hero-image-1-min-1.jpg",
    rating: 4.8,
    reviews: 1500,
    region: "UAE",
    visitTime: "1-2 hours",
    ticketPrice: "159 AED",
    extendedTour: false,
    highlights: [
      "At The Top View Deck",
      "Dubai Fountain",
      "Luxury Lounges"
    ],
    instructions: [
      "Book your visit time in advance.",
      "Try the nighttime fountain show.",
      "Bring a good camera!"
    ],
    info: {
      location: "Dubai, UAE",
      builtYear: "2010",
      famousFor: "Tallest building in the world"
    },
    travelTips: [
      "Use the metro for easy access.",
      "Weekends can be extremely crowded."
    ]
  },
  {
    name: "Petra",
    desc: "A stunning ancient city carved into red rock cliffs, known as the 'Rose City' and one of the New Seven Wonders of the World.",
    imageSrc: "./img/petra.avif",
    rating: 4.9,
    reviews: 880,
    region: "Jordan",
    visitTime: "4-6 hours",
    ticketPrice: "50 JOD",
    extendedTour: true,
    highlights: [
      "The Treasury",
      "The Siq Canyon",
      "The Monastery"
    ],
    instructions: [
      "Carry plenty of water and sunscreen.",
      "Be ready for long walking distances.",
      "Hire a local guide for historical insights."
    ],
    info: {
      location: "Ma'an Governorate, Jordan",
      builtYear: "312 BC",
      famousFor: "Ancient rock-cut architecture"
    },
    travelTips: [
      "Wear comfortable clothing.",
      "Try visiting early for the best light and fewer crowds."
    ]
  }
];

function showTour(tour) {

 
  document.getElementById("tour-image").src = tour.imageSrc;
  document.getElementById("tour-name").innerHTML = tour.name;
  document.getElementById("tour-region").innerHTML = tour.region;
  document.getElementById("tour-rating").innerHTML = tour.rating;
  document.getElementById("tour-reviews").innerHTML = `(${tour.reviews} reviews)`;
  document.getElementById("tour-desc").innerHTML = tour.desc;
  document.getElementById("tour-hours").innerHTML = `<strong>Visit Time:</strong> ${tour.visitTime}`;
  document.getElementById("tour-price").innerHTML = tour.ticketPrice;

  
  let highlightsHTML = "";
  for (let i = 0; i < tour.highlights.length; i++) {
    highlightsHTML += `<li>${tour.highlights[i]} </li>`;
  }
  document.getElementById("tour-highlights").innerHTML = highlightsHTML;

  
  let instructionsHTML = "";
  for (let j = 0; j < tour.instructions.length; j++) {
    instructionsHTML += "<li>" + tour.instructions[j] + "</li>";
  }

  document.getElementById("tour-instructions").innerHTML = instructionsHTML;

  
  document.getElementById("tour-info").innerHTML =
    "<li><strong>Location:</strong> " + tour.info.location + "</li>" +
    "<li><strong>Built Year:</strong> " + tour.info.builtYear + "</li>" +
    "<li> <strong>Famous For:</strong>" + tour.info.famousFor + "</li>";

 
  let tipsHTML = "";
  for (let k = 0; k < tour.travelTips.length; k++) {
    tipsHTML += "<li>" + tour.travelTips[k] + "</li>";
  }

  document.getElementById("tour-tips").innerHTML = tipsHTML;

 
  if (tour.extendedTour === true) {
    document.getElementById("extended-message").classList.remove("d-none");
    document.getElementById("extended-message").innerHTML = "This tour is an extended tour. Please note that the tour includes additional fees.";
  }
  else {
    document.getElementById("extended-message").classList.add("d-none");
  }
}


  var lastRandom; 
document.getElementById("changeTourBtn").onclick = function ()
 { 
  var randomIndex; 
  do {
     randomIndex = Math.floor(Math.random() * tours.length);
     } while (randomIndex === lastRandom); 
     lastRandom = randomIndex; 
     showTour(tours[randomIndex]); 

    };

showTour(tours[0]);