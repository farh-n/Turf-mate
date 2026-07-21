import type { Turf } from "../types/turf";

import football1 from "../assets/turfs/football1.png";
import football2 from "../assets/turfs/football2.png";
import football3 from "../assets/turfs/football3.png";

import cricket1 from "../assets/turfs/cricket1.jpg";
import cricket2 from "../assets/turfs/cricket2.jpg";

import badminton1 from "../assets/turfs/badminton1.png";
import badminton2 from "../assets/turfs/badminton2.png";

export const turfs: Turf[] = [
  {
    id: "1",

    name: "Green Valley Arena",
    description:"Green Valley Arena is a turf which offers Football and is located in HSR Layout The turf is aesthetic and has good quality turfs.",
    images: [
      football1,
      football2,
      football3,
    ],

    location: "HSR Layout, Bangalore",

    offerings: [
      {
        sport: "Football",
        pricePerHour: 1200,
      },
      {
        sport: "Cricket",
        pricePerHour: 950,
      },
    ],

    rating: 4.8,

    openingHours: "6:00 AM - 11:00 PM",

    amenities: [
      "Parking",
      "Flood Lights",
      "Washroom",
      "Drinking Water",
      "Changing Room",
    ],
  },

  {
    id: "2",

    name: "Champions Sports Hub",

    description:"Green Valley Arena is a turf which offers Football and is located in HSR Layout The turf is aesthetic and has good quality turfs.",

    images: [
      cricket1,
      cricket2,
      football2,
    ],

    location: "Koramangala, Bangalore",

    offerings: [
      {
        sport: "Football",
        pricePerHour: 1000,
      },
      {
        sport: "Cricket",
        pricePerHour: 850,
      },
      {
        sport: "Badminton",
        pricePerHour: 450,
      },
    ],

    rating: 4.9,

    openingHours: "24 Hours",

    amenities: [
      "Parking",
      "Cafeteria",
      "Washroom",
      "Locker Room",
      "Flood Lights",
    ],
  },

  {
    id: "3",

    name: "Elite Badminton & Turf",
    description:"Elite Badminton & Turf is a indoor badminton court and turf which offers Football,Badminton and is located in Electronic City Layout The turf is aesthetic and has good quality turfs.",

    images: [
      badminton1,
      badminton2,
      football3,
    ],

    location: "Electronic City, Bangalore",

    offerings: [
      {
        sport: "Badminton",
        pricePerHour: 400,
      },
      {
        sport: "Football",
        pricePerHour: 1100,
      },
    ],

    rating: 4.7,

    openingHours: "5:00 AM - 12:00 AM",

    amenities: [
      "Parking",
      "Changing Room",
      "Equipment Rental",
      "Washroom",
    ],
  },

  {
    id: "4",

    name: "PlayZone Arena",
    description:"Playzone Arena is a turf which offers Footballand cricket and is located in Whitefield The turf is aesthetic and has good quality turfs.",

    images: [
      football2,
      football1,
      cricket1,
    ],

    location: "Whitefield, Bangalore",

    offerings: [
      {
        sport: "Football",
        pricePerHour: 1300,
      },
      {
        sport: "Cricket",
        pricePerHour: 900,
      },
    ],

    rating: 4.6,

    openingHours: "6:00 AM - 10:00 PM",

    amenities: [
      "Flood Lights",
      "Parking",
      "Washroom",
      "Drinking Water",
    ],
  },

  {
    id: "5",

    name: "Victory Sports Arena",
    description:"Victory sports Arena is a turf which offers Football,Cricket and Badminton and is located in Indiranagar The turf is aesthetic and has good quality turfs.",

    images: [
      cricket2,
      football3,
      badminton1,
    ],

    location: "Indiranagar, Bangalore",

    offerings: [
      {
        sport: "Cricket",
        pricePerHour: 950,
      },
      {
        sport: "Badminton",
        pricePerHour: 500,
      },
    ],

    rating: 4.8,

    openingHours: "24 Hours",

    amenities: [
      "Parking",
      "Cafeteria",
      "Equipment Rental",
      "Changing Room",
      "Washroom",
    ],
  },
];