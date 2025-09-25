import React, { useState } from 'react';
import { User, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { keralaRegions } from '../../data/keralaCrops';

interface FarmerProfileStepProps {
  onNext: (data: FarmerProfileData) => void;
  onPrevious: () => void;
}

export interface FarmerProfileData {
  name: string;
  location: string;
  district: string;
  language: 'en' | 'ml';
}

export function FarmerProfileStep({ onNext, onPrevious }: FarmerProfileStepProps) {
  const [formData, setFormData] = useState<FarmerProfileData>({
    name: '',
    location: '',
    district: '',
    language: 'en'
  });

  const [errors, setErrors] = useState<Partial<FarmerProfileData>>({});

  const validateForm = () => {
    const newErrors: Partial<FarmerProfileData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.location) {
      newErrors.location = 'Please select your location';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext(formData);
    }
  };

  const locationOptions = keralaRegions.map(region => ({
    value: region.id,
    label: region.name,
    description: region.district
  }));

  const handleLocationChange = (locationId: string) => {
    const selectedRegion = keralaRegions.find(r => r.id === locationId);
    setFormData(prev => ({
      ...prev,
      location: locationId,
      district: selectedRegion?.district || ''
    }));
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <User className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Tell us about yourself
        </h2>
        <p className="text-gray-600">
          Help us personalize your farming experience
        </p>
      </div>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-green-600" />
            Farmer Profile
          </h3>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Your Name (Optional)"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              error={errors.name}
            />

            <Select
              label="Farm Location *"
              options={locationOptions}
              value={formData.location}
              onChange={(e) => handleLocationChange(e.target.value)}
              error={errors.location}
              helper="Select the region closest to your farm"
            />

            <Select
              label="Preferred Language"
              options={[
                { value: 'en', label: 'English' },
                { value: 'ml', label: 'Malayalam (Coming Soon)' }
              ]}
              value={formData.language}
              onChange={(e) => setFormData(prev => ({ ...prev, language: e.target.value as 'en' | 'ml' }))}
            />

            <div className="flex space-x-4 pt-6">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={onPrevious}
              >
                Previous
              </Button>
              <Button 
                type="submit" 
                className="flex-1"
              >
                Continue
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}