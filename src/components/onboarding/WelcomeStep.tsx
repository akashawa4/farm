import React from 'react';
import { Sprout, Users, Calendar, Target } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';

interface WelcomeStepProps {
  onNext: () => void;
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  const features = [
    {
      icon: Calendar,
      title: 'Smart Planning',
      description: 'Get personalized crop calendars based on Kerala\'s seasons'
    },
    {
      icon: Target,
      title: 'Daily Tasks',
      description: 'Receive daily guidance for optimal crop management'
    },
    {
      icon: Sprout,
      title: 'Expert Guidance',
      description: 'Access tools, videos, and safety tips from agricultural experts'
    },
    {
      icon: Users,
      title: 'Local Focus',
      description: 'Tailored specifically for Malayaaram and Kerala farming conditions'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <Sprout className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Farmer's Companion
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Your intelligent farming assistant designed specifically for Kerala farmers. 
          Get personalized guidance from seed to harvest.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {features.map((feature, index) => (
          <Card key={index} className="p-6" hoverable>
            <CardContent className="p-0">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button size="lg" onClick={onNext} className="px-12">
          Get Started
        </Button>
        <p className="text-sm text-gray-500 mt-4">
          Takes less than 5 minutes to set up your farm profile
        </p>
      </div>
    </div>
  );
}