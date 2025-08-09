import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, BedDouble, IndianRupee, Camera } from 'lucide-react';
import { Room } from '../../types';

interface RoomCardProps {
  room: Room;
}

const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  const primaryImage = room.photos && room.photos.length > 0 ? room.photos[0] : null;

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="relative h-48 bg-gray-200">
        {primaryImage ? (
          <img
            src={`http://localhost:5000${primaryImage}`}
            alt={room.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <Camera className="h-12 w-12" />
          </div>
        )}
        
        {room.photos && room.photos.length > 1 && (
          <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-md text-sm flex items-center space-x-1">
            <Camera className="h-3 w-3" />
            <span>{room.photos.length}</span>
          </div>
        )}
        
        <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          {room.bhk}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {room.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {room.description}
        </p>

        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{room.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <BedDouble className="h-4 w-4" />
            <span>{room.bhk}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center space-x-1 text-green-600 font-semibold">
              <IndianRupee className="h-4 w-4" />
              <span>{room.rent.toLocaleString()}/month</span>
            </div>
            {room.brokerage > 0 && (
              <div className="text-xs text-gray-500">
                + ₹{room.brokerage.toLocaleString()} brokerage
              </div>
            )}
          </div>
          
          <Link
            to={`/rooms/${room._id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;