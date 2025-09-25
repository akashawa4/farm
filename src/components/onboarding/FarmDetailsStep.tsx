import React, { useState } from 'react';
import { MapPin, Droplets, Sun } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { soilTypes } from '../../data/keralaCrops';

interface FarmDetailsStepProps {
  onNext: (data: FarmDetailsData) => void;
  onPrevious: () => void;
}

export interface FarmDetailsData {
  farmName: string;
  area: number;
  areaUnit: 'acres' | 'hectares' | 'sqm';
  soilType: string;
  soilNotes: string;
  irrigationAvailable: boolean;
  irrigationType: string;
  sunlightExposure: 'full_sun' | 'partial_shade' | 'shade';
}

export function FarmDetailsStep({ onNext, onPrevious }: FarmDetailsStepProps) {
  const [formData, setFormData] = useState<FarmDetailsData>({
    farmName: '',
    area: 0,
    areaUnit: 'acres',
    soilType: '',
    soilNotes: '',
    irrigationAvailable: false,
    irrigationType: '',
    sunlightExposure: 'full_sun'
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FarmDetailsData, string>>>({});

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FarmDetailsData, string>> = {};

    if (!formData.farmName.trim()) {
      newErrors.farmName = 'Farm name is required';
    }

    if (formData.area <= 0) {
      newErrors.area = 'Please enter a valid area';
    }

    if (!formData.soilType) {
      newErrors.soilType = 'Please select your soil type';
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

  const areaUnitOptions = [
    { value: 'acres', label: 'Acres' },
    { value: 'hectares', label: 'Hectares' },
    { value: 'sqm', label: 'Square Meters' }
  ];

  const irrigationTypeOptions = [
    { value: 'drip', label: 'Drip Irrigation' },
    { value: 'sprinkler', label: 'Sprinkler System' },
    { value: 'flood', label: 'Flood Irrigation' },
    { value: 'manual', label: 'Manual Watering' }
  ];

  const sunlightOptions = [
    { value: 'full_sun', label: 'Full Sun (6+ hours daily)' },
    { value: 'partial_shade', label: 'Partial Shade (3-6 hours daily)' },
    { value: 'shade', label: 'Shade (Less than 3 hours daily)' }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <MapPin className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Farm Details
        </h2>
        <p className="text-gray-600">
          Tell us about your farming land and conditions
        </p>
      </div>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">
            Farm Information
          </h3>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Farm Name *"
              placeholder="e.g., My Family Farm, Plot 123"
              value={formData.farmName}
              onChange={(e) => setFormData(prev => ({ ...prev, farmName: e.target.value }))}
              error={errors.farmName}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <Input
                  label="Farm Area *"
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="Enter area"
                  value={formData.area || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, area: parseFloat(e.target.value) || 0 }))}
                  error={errors.area}
                />
              </div>
              <Select
                label="Unit"
                options={areaUnitOptions}
                value={formData.areaUnit}
                onChange={(e) => setFormData(prev => ({ ...prev, areaUnit: e.target.value as any }))}
              />
            </div>

            <Select
              label="Soil Type *"
              options={soilTypes}
              value={formData.soilType}
              onChange={(e) => setFormData(prev => ({ ...prev, soilType: e.target.value }))}
              error={errors.soilType}
              helper="If you're unsure, 'Loamy' is a good default for most Kerala farms"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Soil Notes (Optional)
              </label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                placeholder="e.g., Recently fertilized, rocky areas, drainage issues..."
                value={formData.soilNotes}
                onChange={(e) => setFormData(prev => ({ ...prev, soilNotes: e.target.value }))}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Droplets className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium text-gray-700">
                  Do you have irrigation facilities?
                </span>
              </div>
              <div className="flex space-x-6">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="irrigation"
                    checked={formData.irrigationAvailable}
                    onChange={() => setFormData(prev => ({ ...prev, irrigationAvailable: true }))}
                    className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">Yes</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="irrigation"
                    checked={!formData.irrigationAvailable}
                    onChange={() => setFormData(prev => ({ ...prev, irrigationAvailable: false, irrigationType: '' }))}
                    className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">No</span>
                </label>
              </div>
            </div>

            {formData.irrigationAvailable && (
              <Select
                label="Irrigation Type"
                options={irrigationTypeOptions}
                value={formData.irrigationType}
                onChange={(e) => setFormData(prev => ({ ...prev, irrigationType: e.target.value }))}
              />
            )}

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Sun className="w-5 h-5 text-yellow-500" />
                <span className="text-sm font-medium text-gray-700">
                  Sunlight Exposure
                </span>
              </div>
              <Select
                label=""
                options={sunlightOptions}
                value={formData.sunlightExposure}
                onChange={(e) => setFormData(prev => ({ ...prev, sunlightExposure: e.target.value as any }))}
                helper="Consider any trees, buildings, or hills that might block sunlight"
              />
            </div>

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