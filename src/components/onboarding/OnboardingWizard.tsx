import React, { useState } from 'react';
import { Progress } from '../ui/Progress';
import { WelcomeStep } from './WelcomeStep';
import { FarmerProfileStep, FarmerProfileData } from './FarmerProfileStep';
import { FarmDetailsStep, FarmDetailsData } from './FarmDetailsStep';
import { CropSelectionStep, CropSelectionData } from './CropSelectionStep';
import { useApp } from '../../context/AppContext';
import { onboardingService } from '../../services/onboardingService';

const STEPS = [
  { id: 'welcome', title: 'Welcome', component: WelcomeStep },
  { id: 'profile', title: 'Profile', component: FarmerProfileStep },
  { id: 'farm', title: 'Farm Details', component: FarmDetailsStep },
  { id: 'crop', title: 'Crop Selection', component: CropSelectionStep }
];

export function OnboardingWizard() {
  const { dispatch } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<{
    profile?: FarmerProfileData;
    farm?: FarmDetailsData;
    crop?: CropSelectionData;
  }>({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleNext = () => {
    setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleProfileSubmit = (data: FarmerProfileData) => {
    setFormData(prev => ({ ...prev, profile: data }));
    handleNext();
  };

  const handleFarmSubmit = (data: FarmDetailsData) => {
    setFormData(prev => ({ ...prev, farm: data }));
    handleNext();
  };

  const handleCropSubmit = async (data: CropSelectionData) => {
    setFormData(prev => ({ ...prev, crop: data }));
    
    // Complete onboarding and save data
    const completeProfile = {
      ...formData,
      crop: data
    };

    setIsSaving(true);
    setSaveError(null);

    try {
      // Generate a mock user ID for demo purposes
      const mockUserId = `demo_user_${Date.now()}`;
      
      // Save complete profile to Firestore
      const result = await onboardingService.saveUserProfile(mockUserId, completeProfile);
      
      if (result.success) {
        console.log('Profile saved successfully:', result.data);
        
        // Save to localStorage for persistence
        localStorage.setItem('userProfile', JSON.stringify(completeProfile));
        localStorage.setItem('userId', mockUserId);
        
        // Complete onboarding
        dispatch({ type: 'COMPLETE_ONBOARDING' });
      } else {
        setSaveError(result.error || 'Failed to save profile. Please try again.');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      setSaveError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const currentStepComponent = STEPS[currentStep];
  const CurrentComponent = currentStepComponent.component;

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep onNext={handleNext} />;
      case 1:
        return (
          <FarmerProfileStep 
            onNext={handleProfileSubmit} 
            onPrevious={handlePrevious}
          />
        );
      case 2:
        return (
          <FarmDetailsStep 
            onNext={handleFarmSubmit} 
            onPrevious={handlePrevious}
          />
        );
      case 3:
        return (
          <CropSelectionStep 
            onNext={handleCropSubmit} 
            onPrevious={handlePrevious}
            isSaving={isSaving}
            saveError={saveError}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {currentStep > 0 && (
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-lg font-semibold text-gray-900">
                Setup Your Farm Profile
              </h1>
              <span className="text-sm text-gray-500">
                Step {currentStep} of {STEPS.length - 1}
              </span>
            </div>
            <Progress 
              value={currentStep} 
              max={STEPS.length - 1} 
              className="mb-2" 
            />
            <div className="flex justify-between text-xs text-gray-500">
              {STEPS.slice(1).map((step, index) => (
                <span 
                  key={step.id}
                  className={index + 1 <= currentStep ? 'text-green-600 font-medium' : ''}
                >
                  {step.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="py-8">
        {renderCurrentStep()}
      </main>
    </div>
  );
}