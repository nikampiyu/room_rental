import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, BedDouble, IndianRupee, Calendar, ArrowLeft, Camera } from 'lucide-react';
import { Room } from '../types';
import { roomService } from '../services/roomService';
import { visitService } from '../services/visitService';
import { useAuth } from '../context/AuthContext';

const RoomDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [showVisitForm, setShowVisitForm] = useState(false);
  const [scheduledAt, setScheduledAt] = useState('');
  const [visitLoading, setVisitLoading] = useState(false);

  useEffect(() => {
    const fetchRoom = async () => {
      if (!id) return;
      
      try {
        const data = await roomService.getRoom(id);
        setRoom(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch room details');
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [id]);

  const handleScheduleVisit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !scheduledAt) return;

    try {
      setVisitLoading(true);
      await visitService.scheduleVisit(id, scheduledAt);
      setShowVisitForm(false);
      setScheduledAt('');
      alert('Visit scheduled successfully!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to schedule visit');
    } finally {
      setVisitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Room not found</h3>
        <p className="text-gray-600 mb-4">{error || 'The room you are looking for does not exist.'}</p>
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Back to Rooms
        </button>
      </div>
    );
  }

  const minDateTime = new Date().toISOString().slice(0, 16);

  return (
    <div className="space-y-8">
      <button
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Rooms</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative h-64 md:h-80 lg:h-96 bg-gray-200 rounded-xl overflow-hidden">
            {room.photos && room.photos.length > 0 ? (
              <img
                src={`http://localhost:5000${room.photos[selectedImage]}`}
                alt={room.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <Camera className="h-16 w-16" />
              </div>
            )}
          </div>
          
          {room.photos && room.photos.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {room.photos.map((photo, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-20 rounded-md overflow-hidden ${
                    selectedImage === index ? 'ring-2 ring-blue-600' : ''
                  }`}
                >
                  <img
                     src={`http://localhost:5000${photo}`}
                    alt={`${room.title} ${index + 1}`}
                    className="w-full h-full object-cover hover:opacity-80 transition-opacity"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Room Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{room.title}</h1>
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4" />
                <span>{room.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <BedDouble className="h-4 w-4" />
                <span>{room.bhk}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-semibold text-gray-900">Monthly Rent</span>
              <div className="flex items-center space-x-1 text-2xl font-bold text-green-600">
                <IndianRupee className="h-6 w-6" />
                <span>{room.rent.toLocaleString()}</span>
              </div>
            </div>
            {room.brokerage > 0 && (
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Brokerage</span>
                <span>₹{room.brokerage.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-600 leading-relaxed">{room.description}</p>
          </div>

          {user && !user.isAdmin && (
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Schedule a Visit</h3>
              {!showVisitForm ? (
                <button
                  onClick={() => setShowVisitForm(true)}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Schedule Visit</span>
                </button>
              ) : (
                <form onSubmit={handleScheduleVisit} className="space-y-4">
                  <div>
                    <label htmlFor="scheduledAt" className="block text-sm font-medium text-gray-700 mb-1">
                      Select Date and Time
                    </label>
                    <input
                      type="datetime-local"
                      id="scheduledAt"
                      value={scheduledAt}
                      onChange={(e) => setScheduledAt(e.target.value)}
                      min={minDateTime}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      disabled={visitLoading}
                      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
                    >
                      {visitLoading ? 'Scheduling...' : 'Confirm Visit'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowVisitForm(false)}
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;