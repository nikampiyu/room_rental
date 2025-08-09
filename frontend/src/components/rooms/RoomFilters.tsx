import React from 'react';
import { Search, Filter } from 'lucide-react';

interface RoomFiltersProps {
  filters: {
    bhk: string;
    location: string;
  };
  onFiltersChange: (filters: { bhk: string; location: string }) => void;
}

const RoomFilters: React.FC<RoomFiltersProps> = ({ filters, onFiltersChange }) => {
  const bhkOptions = ['', '1BHK', '2BHK', '3BHK', '4BHK'];
  const locationOptions = ['', 'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad'];

  const handleFilterChange = (key: string, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <div className="flex items-center space-x-2 mb-4">
        <Filter className="h-5 w-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-900">Filter Rooms</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bhk" className="block text-sm font-medium text-gray-700 mb-2">
            Room Type
          </label>
          <select
            id="bhk"
            value={filters.bhk}
            onChange={(e) => handleFilterChange('bhk', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Types</option>
            {bhkOptions.slice(1).map((bhk) => (
              <option key={bhk} value={bhk}>
                {bhk}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <select
            id="location"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Locations</option>
            {locationOptions.slice(1).map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default RoomFilters;