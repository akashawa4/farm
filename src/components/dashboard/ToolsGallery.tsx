import React, { useState } from 'react';
import { Search, Play, ShoppingCart } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardHeader, CardContent, CardFooter } from '../ui/Card';
import { farmingTools } from '../../data/tools';

export function ToolsGallery() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(farmingTools.map(tool => tool.category)))];

  const filteredTools = farmingTools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.short_description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.recommended_use.some(use => use.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const formatPrice = (tool: typeof farmingTools[0]) => {
    const { min, max, currency } = tool.price_range;
    if (min === max) {
      return `${currency} ${min.toLocaleString()}`;
    }
    return `${currency} ${min.toLocaleString()} - ${max.toLocaleString()}`;
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2">Tools & Equipment Guide</h2>
        <p className="text-sm sm:text-base text-gray-600">
          Essential farming tools with video tutorials and local pricing information
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search tools..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 text-sm sm:text-base"
          />
        </div>
        
        <div className="flex flex-wrap gap-1 sm:gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors capitalize ${
                selectedCategory === category
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'All' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredTools.map((tool) => (
          <Card key={tool.id} hoverable>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">{tool.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-500">{tool.category}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-xs sm:text-sm font-medium text-green-600">{formatPrice(tool)}</p>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-2">{tool.short_description}</p>
              
              {/* Video Thumbnail */}
              <div className="relative bg-gray-100 rounded-lg aspect-video mb-4 overflow-hidden group cursor-pointer">
                <img 
                  src={`https://img.youtube.com/vi/${tool.youtube_video_id}/maxresdefault.jpg`}
                  alt={`${tool.name} tutorial`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center group-hover:bg-opacity-50 transition-colors">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center group-hover:bg-opacity-100 transition-colors">
                    <Play className="w-4 h-4 sm:w-6 sm:h-6 text-gray-800 ml-0.5 sm:ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-white text-xs sm:text-sm font-medium bg-black bg-opacity-50 px-2 py-1 rounded text-center">
                    How to use {tool.name}
                  </p>
                </div>
              </div>

              {/* Recommended Uses */}
              <div className="mb-4">
                <p className="text-xs sm:text-sm font-medium text-gray-700 mb-2">Best for:</p>
                <div className="flex flex-wrap gap-1">
                  {tool.recommended_use.slice(0, 2).map((use) => (
                    <span
                      key={use}
                      className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs bg-blue-100 text-blue-800 rounded-full capitalize"
                    >
                      {use.replace(/_/g, ' ')}
                    </span>
                  ))}
                  {tool.recommended_use.length > 2 && (
                    <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                      +{tool.recommended_use.length - 2} more
                    </span>
                  )}
                </div>
              </div>
            </CardContent>

            <CardFooter>
              <div className="flex space-x-2 w-full">
                <Button 
                  variant="outline" 
                  className="flex-1 text-xs sm:text-sm"
                  size="sm"
                  onClick={() => window.open(`https://youtube.com/watch?v=${tool.youtube_video_id}`, '_blank')}
                >
                  <Play className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Watch Tutorial</span>
                  <span className="sm:hidden">Watch</span>
                </Button>
                <Button 
                  variant="secondary" 
                  size="sm"
                  className="px-2 sm:px-3"
                >
                  <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredTools.length === 0 && (
        <Card>
          <CardContent className="p-8 sm:p-12 text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
            </div>
            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No tools found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4">
              Try adjusting your search or filter criteria
            </p>
            <Button variant="outline" size="sm" onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Safety Notice */}
      <Card className="mt-4 sm:mt-6 bg-orange-50 border-orange-200">
        <CardContent className="p-3 sm:p-4">
          <div className="flex items-start space-x-2 sm:space-x-3">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-white text-xs sm:text-sm font-bold">!</span>
            </div>
            <div>
              <h4 className="font-semibold text-orange-800 mb-1 text-sm sm:text-base">Safety First</h4>
              <p className="text-xs sm:text-sm text-orange-700">
                Always read manufacturer instructions and wear appropriate safety gear when using farming tools. 
                Ensure proper maintenance and storage to prevent accidents and extend tool life.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}