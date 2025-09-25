import { Tool } from '../types';

export const farmingTools: Tool[] = [
  {
    id: 'hand_hoe',
    name: 'Hand Hoe',
    short_description: 'Essential tool for soil preparation and weeding',
    recommended_use: ['soil_preparation', 'weeding', 'cultivation'],
    youtube_video_id: 'dQw4w9WgXcQ',
    price_range: { min: 200, max: 500, currency: 'INR' },
    category: 'Hand Tools'
  },
  {
    id: 'seed_drill',
    name: 'Seed Drill',
    short_description: 'Precise seed placement tool',
    recommended_use: ['sowing', 'planting'],
    youtube_video_id: 'dQw4w9WgXcQ',
    price_range: { min: 1500, max: 5000, currency: 'INR' },
    category: 'Planting Tools'
  },
  {
    id: 'sprayer',
    name: 'Knapsack Sprayer',
    short_description: 'For applying fertilizers and pesticides',
    recommended_use: ['fertilizer_application', 'pest_control'],
    youtube_video_id: 'dQw4w9WgXcQ',
    price_range: { min: 800, max: 2000, currency: 'INR' },
    category: 'Application Tools'
  },
  {
    id: 'pruning_shears',
    name: 'Pruning Shears',
    short_description: 'For trimming and harvesting',
    recommended_use: ['pruning', 'harvesting'],
    youtube_video_id: 'dQw4w9WgXcQ',
    price_range: { min: 300, max: 800, currency: 'INR' },
    category: 'Cutting Tools'
  },
  {
    id: 'watering_can',
    name: 'Watering Can',
    short_description: 'Manual watering for small plots',
    recommended_use: ['watering', 'irrigation'],
    youtube_video_id: 'dQw4w9WgXcQ',
    price_range: { min: 150, max: 400, currency: 'INR' },
    category: 'Irrigation'
  },
  {
    id: 'wheelbarrow',
    name: 'Wheelbarrow',
    short_description: 'For transporting soil, compost, and harvest',
    recommended_use: ['transportation', 'soil_movement'],
    youtube_video_id: 'dQw4w9WgXcQ',
    price_range: { min: 2000, max: 4500, currency: 'INR' },
    category: 'Transportation'
  }
];