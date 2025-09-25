import React, { useState } from 'react';
import { Wheat, Search } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { keralaCrops } from '../../data/keralaCrops';
import { Crop } from '../../types';

interface CropSelectionStepProps {
  onNext: (data: CropSelectionData) => void;
  onPrevious: () => void;
  isSaving?: boolean;
  saveError?: string | null;
}

export interface CropSelectionData {
  selectedCrop: Crop;
  targetQuantity: number;
  quantityUnit: string;
}

export function CropSelectionStep({ onNext, onPrevious, isSaving = false, saveError = null }: CropSelectionStepProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);
  const [targetQuantity, setTargetQuantity] = useState<number>(0);
  const [quantityUnit, setQuantityUnit] = useState('kg');
  const [errors, setErrors] = useState<string>('');

  const filteredCrops = keralaCrops.filter(crop =>
    crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crop.local_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crop.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const validateForm = () => {
    if (!selectedCrop) {
      setErrors('Please select a crop to grow');
      return false;
    }
    if (targetQuantity <= 0) {
      setErrors('Please enter a valid target quantity');
      return false;
    }
    setErrors('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm() && selectedCrop) {
      onNext({
        selectedCrop,
        targetQuantity,
        quantityUnit
      });
    }
  };

  const getCropIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'grains':
        return '🌾';
      case 'fruits':
        return '🍌';
      case 'vegetables':
        return '🥬';
      case 'spices':
        return '🌶️';
      case 'tubers':
        return '🥔';
      case 'pulses':
        return '🫘';
      case 'tree crops':
        return '🌴';
      default:
        return '🌱';
    }
  };

  const getQuantityUnits = (crop: Crop | null) => {
    if (!crop) return ['kg'];
    
    switch (crop.category.toLowerCase()) {
      case 'fruits':
      case 'vegetables':
        return ['kg', 'tonnes', 'pieces'];
      case 'grains':
      case 'pulses':
        return ['kg', 'tonnes', 'quintals'];
      case 'tree crops':
        return ['pieces', 'saplings'];
      default:
        return ['kg', 'tonnes'];
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
          <Wheat className="w-8 h-8 text-amber-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Choose Your Crop
        </h2>
        <p className="text-gray-600">
          Select the crop you want to grow and set your target production
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Available Crops for Kerala
              </h3>
              <div className="relative w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search crops..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
              {filteredCrops.map((crop) => (
                <div
                  key={crop.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:shadow-md ${
                    selectedCrop?.id === crop.id
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedCrop(crop)}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{getCropIcon(crop.category)}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900">
                        {crop.name}
                        {crop.local_name && (
                          <span className="text-sm font-normal text-gray-600 ml-2">
                            ({crop.local_name})
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-gray-500 mb-1">{crop.category}</p>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {crop.description}
                      </p>
                      <div className="mt-2 text-xs text-green-600">
                        Growing period: {crop.growing_days} days
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {selectedCrop && (
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-900">
                Production Target
              </h3>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Target Quantity *"
                  type="number"
                  step="0.1"
                  min="0.1"
                  placeholder="Enter quantity"
                  value={targetQuantity || ''}
                  onChange={(e) => setTargetQuantity(parseFloat(e.target.value) || 0)}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Unit
                  </label>
                  <select
                    value={quantityUnit}
                    onChange={(e) => setQuantityUnit(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-base bg-white"
                  >
                    {getQuantityUnits(selectedCrop).map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {(errors || saveError) && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-600">{errors || saveError}</p>
          </div>
        )}

        <div className="flex space-x-4">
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
            disabled={!selectedCrop || isSaving}
          >
            {isSaving ? 'Creating Your Farm Plan...' : 'Create My Farm Plan'}
          </Button>
        </div>
      </form>
    </div>
  );
}