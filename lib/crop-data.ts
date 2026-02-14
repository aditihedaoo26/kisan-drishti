/**
 * KISAN-DRISHTI - Sample Crop Data
 * All prices in INR per quintal (100 kg).
 * This data serves as the in-memory state for the app.
 */

export interface CropData {
  id: string
  name: string
  nameHi: string
  icon: string
  price: number
  previousPrice: number
  unit: string
  category: string
}

export interface WeeklyPrice {
  day: string
  dayHi: string
  wheat: number
  rice: number
  mustard: number
  tomato: number
  onion: number
  potato: number
}

export const initialCropData: CropData[] = [
  {
    id: "wheat",
    name: "Wheat",
    nameHi: "गेहूं",
    icon: "Wheat",
    price: 2275,
    previousPrice: 2150,
    unit: "quintal",
    category: "grain",
  },
  {
    id: "rice",
    name: "Rice",
    nameHi: "चावल",
    icon: "Grip",
    price: 2180,
    previousPrice: 2220,
    unit: "quintal",
    category: "grain",
  },
  {
    id: "mustard",
    name: "Mustard",
    nameHi: "सरसों",
    icon: "Flower2",
    price: 5450,
    previousPrice: 5100,
    unit: "quintal",
    category: "oilseed",
  },
  {
    id: "tomato",
    name: "Tomato",
    nameHi: "टमाटर",
    icon: "Apple",
    price: 3200,
    previousPrice: 3500,
    unit: "quintal",
    category: "vegetable",
  },
  {
    id: "onion",
    name: "Onion",
    nameHi: "प्याज",
    icon: "CircleDot",
    price: 1800,
    previousPrice: 1650,
    unit: "quintal",
    category: "vegetable",
  },
  {
    id: "potato",
    name: "Potato",
    nameHi: "आलू",
    icon: "Egg",
    price: 1200,
    previousPrice: 1350,
    unit: "quintal",
    category: "vegetable",
  },
]

export const weeklyPriceData: WeeklyPrice[] = [
  { day: "Mon", dayHi: "सोम", wheat: 2100, rice: 2200, mustard: 5000, tomato: 3600, onion: 1600, potato: 1400 },
  { day: "Tue", dayHi: "मंगल", wheat: 2120, rice: 2210, mustard: 5050, tomato: 3550, onion: 1620, potato: 1380 },
  { day: "Wed", dayHi: "बुध", wheat: 2150, rice: 2230, mustard: 5100, tomato: 3500, onion: 1650, potato: 1360 },
  { day: "Thu", dayHi: "गुरु", wheat: 2180, rice: 2220, mustard: 5200, tomato: 3400, onion: 1700, potato: 1340 },
  { day: "Fri", dayHi: "शुक्र", wheat: 2220, rice: 2210, mustard: 5300, tomato: 3300, onion: 1750, potato: 1320 },
  { day: "Sat", dayHi: "शनि", wheat: 2250, rice: 2200, mustard: 5400, tomato: 3250, onion: 1780, potato: 1300 },
  { day: "Sun", dayHi: "रवि", wheat: 2275, rice: 2180, mustard: 5450, tomato: 3200, onion: 1800, potato: 1200 },
]
