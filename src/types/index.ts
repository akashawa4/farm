export interface User {
  uid: string;
  name?: string;
  email?: string;
  language: 'en' | 'ml';
  timezone: string;
  preferred_units: 'metric' | 'imperial';
  created_at: string;
}

export interface Farm {
  id: string;
  owner_uid: string;
  name: string;
  location: {
    region: string;
    district: string;
    block?: string;
    lat?: number;
    lon?: number;
  };
  area: {
    value: number;
    unit: 'acres' | 'hectares' | 'sqm';
  };
  soil_type: 'sandy' | 'loamy' | 'clay' | 'peat' | 'silty' | 'mixed';
  soil_notes?: string;
  irrigation: {
    available: boolean;
    type?: 'drip' | 'sprinkler' | 'flood' | 'manual';
  };
  sunlight: 'full_sun' | 'partial_shade' | 'shade';
  created_at: string;
}

export interface Crop {
  id: string;
  name: string;
  local_name?: string;
  category: string;
  planting_season: string[];
  growing_days: number;
  description: string;
  thumbnail?: string;
}

export interface Plan {
  id: string;
  farm_id: string;
  crop: Crop;
  target_quantity: {
    value: number;
    unit: string;
  };
  status: 'active' | 'completed' | 'paused';
  created_at: string;
  start_date: string;
  expected_harvest: string;
}

export interface CalendarEvent {
  id: string;
  plan_id: string;
  title: string;
  description: string;
  start_date_time: string;
  end_date_time?: string;
  reminder_offsets: number[];
  task_ids: string[];
  event_type: 'planting' | 'irrigation' | 'fertilizer' | 'pest_control' | 'harvest' | 'maintenance';
  status: 'pending' | 'completed' | 'overdue';
}

export interface Task {
  id: string;
  event_id?: string;
  plan_id: string;
  title: string;
  details: string;
  priority: 1 | 2 | 3 | 4 | 5;
  due_date: string;
  completed: boolean;
  estimated_duration?: number;
  assigned_to?: string;
}

export interface Tool {
  id: string;
  name: string;
  short_description: string;
  recommended_use: string[];
  youtube_video_id: string;
  price_range: {
    min: number;
    max: number;
    currency: string;
  };
  category: string;
}

export interface RegionData {
  id: string;
  name: string;
  district: string;
  state: string;
  planting_windows: Record<string, {
    start_month: number;
    end_month: number;
    optimal_month: number;
  }>;
  soil_amendments: Record<string, string[]>;
  common_pests: string[];
  rainfall_pattern: 'monsoon' | 'winter' | 'summer';
}