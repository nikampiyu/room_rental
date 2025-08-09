import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, BedDouble } from 'lucide-react';
import { Visit } from '../types';
import { visitService } from '../services/visitService';

const MyVisits: React.FC = () => {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handleDelete = async (id: string) => {
  if (!window.confirm("Are you sure you want to cancel this visit?")) return;

  try {
    await visitService.deleteVisit(id); // Make sure this service exists
    setVisits((prev) => prev.filter((v) => v._id !== id));
  } catch (err) {
    alert("Failed to delete visit");
  }
};

  useEffect(() => {
    const fetchVisits = async () => {
      try {
        const data = await visitService.getUserVisits();
        setVisits(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch visits');
      } finally {
        setLoading(false);
      }
    };

    fetchVisits();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">My Scheduled Visits</h1>
        <p className="text-gray-600">Manage your upcoming room visits</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      {visits.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No visits scheduled</h3>
          <p className="text-gray-600">
            Browse rooms and schedule your first visit to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visits
            .filter((visit) => visit.room && visit.room.title)
            .map((visit) => (
            <div key={visit._id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{visit.room.title}</h3>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                  {visit.room.bhk}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{visit.room.location}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">
                    {new Date(visit.scheduledAt).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">
                    {new Date(visit.scheduledAt).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-green-600 font-semibold">
                  ₹{visit.room.rent.toLocaleString()}/month
                </div>
                <div className={`text-xs px-2 py-1 rounded-full ${
                  new Date(visit.scheduledAt) > new Date() 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {new Date(visit.scheduledAt) > new Date() ? 'Upcoming' : 'Completed'}
                </div>

                 {/* Cancel button - only for upcoming visits */}
                  {new Date(visit.scheduledAt) > new Date() && (
                    <button
                      onClick={() => handleDelete(visit._id)}
                      className="text-red-600 hover:text-red-800 text-sm ml-2"
                    >
                      Cancel
                    </button>
                  )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyVisits;