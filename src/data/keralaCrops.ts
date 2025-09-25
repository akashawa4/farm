import { Crop } from '../types';

export const keralaCrops: Crop[] = [
  {
    id: 'rice',
    name: 'Rice',
    local_name: 'Nellu',
    category: 'Grains',
    planting_season: ['kharif', 'rabi'],
    growing_days: 120,
    description: 'Staple grain crop, suitable for paddy fields'
  },
  {
    id: 'coconut',
    name: 'Coconut',
    local_name: 'Thenga',
    category: 'Tree Crops',
    planting_season: ['pre-monsoon', 'post-monsoon'],
    growing_days: 365,
    description: 'Perennial crop, primary source of income for many Kerala farmers'
  },
  {
    id: 'banana',
    name: 'Banana',
    local_name: 'Vaazha',
    category: 'Fruits',
    planting_season: ['year-round'],
    growing_days: 300,
    description: 'Fast-growing fruit crop, suitable for small holdings'
  },
  {
    id: 'cassava',
    name: 'Cassava',
    local_name: 'Kappa',
    category: 'Tubers',
    planting_season: ['pre-monsoon'],
    growing_days: 240,
    description: 'Drought-resistant tuber crop, important food security crop'
  },
  {
    id: 'green_gram',
    name: 'Green Gram',
    local_name: 'Cherupayar',
    category: 'Pulses',
    planting_season: ['summer', 'winter'],
    growing_days: 65,
    description: 'Short duration pulse crop, good for crop rotation'
  },
  {
    id: 'black_pepper',
    name: 'Black Pepper',
    local_name: 'Kurumulaku',
    category: 'Spices',
    planting_season: ['monsoon'],
    growing_days: 365,
    description: 'High-value spice crop, climbing vine'
  },
  {
    id: 'ginger',
    name: 'Ginger',
    local_name: 'Inchi',
    category: 'Spices',
    planting_season: ['pre-monsoon'],
    growing_days: 240,
    description: 'Valuable spice and medicinal crop'
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    local_name: 'Manjal',
    category: 'Spices',
    planting_season: ['pre-monsoon'],
    growing_days: 270,
    description: 'Important spice and medicinal crop'
  },
  {
    id: 'okra',
    name: 'Okra',
    local_name: 'Vendakka',
    category: 'Vegetables',
    planting_season: ['year-round'],
    growing_days: 60,
    description: 'Popular vegetable, multiple harvests possible'
  },
  {
    id: 'brinjal',
    name: 'Brinjal',
    local_name: 'Vazhuthana',
    category: 'Vegetables',
    planting_season: ['year-round'],
    growing_days: 75,
    description: 'Common vegetable crop, good market demand'
  }
];

export const keralaRegions = [
  {
    id: 'malayaaram',
    name: 'Malayaaram',
    district: 'Idukki',
    state: 'Kerala'
  },
  {
    id: 'thiruvananthapuram',
    name: 'Thiruvananthapuram',
    district: 'Thiruvananthapuram',
    state: 'Kerala'
  },
  {
    id: 'kochi',
    name: 'Kochi',
    district: 'Ernakulam',
    state: 'Kerala'
  },
  {
    id: 'kozhikode',
    name: 'Kozhikode',
    district: 'Kozhikode',
    state: 'Kerala'
  },
  {
    id: 'kottayam',
    name: 'Kottayam',
    district: 'Kottayam',
    state: 'Kerala'
  }
];

export const soilTypes = [
  { value: 'sandy', label: 'Sandy Soil', description: 'Well-draining, low nutrient retention' },
  { value: 'loamy', label: 'Loamy Soil', description: 'Ideal mix of sand, silt, and clay' },
  { value: 'clay', label: 'Clay Soil', description: 'High nutrient retention, poor drainage' },
  { value: 'peat', label: 'Peat Soil', description: 'High organic matter, acidic' },
  { value: 'silty', label: 'Silty Soil', description: 'Fine particles, good fertility' },
  { value: 'mixed', label: 'Mixed Soil', description: 'Combination of different soil types' }
];