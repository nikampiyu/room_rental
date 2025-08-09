import React, { useState, useEffect } from 'react';
import { Calendar, User, MapPin, Clock, Phone, Mail } from 'lucide-react';
import { Visit } from '../../types';
import { visitService } from '../../services/visitService';

const AdminVisits: React.FC = () => {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handleDelete = async (id: string) => {
  if (!window.confirm("Are you sure you want to cancel this visit?")) return;

  try {
    await visitService.deleteVisit(id);
    setVisits((prev) => prev.filter((v) => v._id !== id));
  } catch (err: any) {
    alert(err.response?.data?.message || "Failed to cancel visit");
  }
};

  useEffect(() => {
    const fetchVisits = async () => {
      try {
        const data = await visitService.getAllVisits();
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
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">All Scheduled Visits</h1>
        <p className="text-gray-600">Manage and track all room visits</p>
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
            Visits will appear here once users start scheduling them.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Visitor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Room
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Scheduled Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {visits.map((visit) => (
                  <tr key={visit._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <User className="h-5 w-5 text-blue-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {visit.user.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {visit.user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        {visit.room ? (
                          <>
                            <div className="text-sm font-medium text-gray-900">{visit.room.title}</div>
                            <div className="text-sm text-gray-500 flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{visit.room.location}</span>
                              <span>• {visit.room.bhk}</span>
                            </div>
                          </>
                        ) : (
                          <div className="text-sm text-red-500 italic">[Room deleted]</div>
                        )}
                      </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(visit.scheduledAt).toLocaleDateString()}</span>
                      </div>
                      <div className="text-sm text-gray-500 flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>
                          {new Date(visit.scheduledAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        new Date(visit.scheduledAt) > new Date()
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {new Date(visit.scheduledAt) > new Date() ? 'Upcoming' : 'Completed'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3" />
                          <span>{visit.user.mobile}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Mail className="h-3 w-3" />
                          <span className="truncate max-w-32">{visit.user.email}</span>
                        </div>

                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(visit.scheduledAt) > new Date() && (
                          <button
                            onClick={() => handleDelete(visit._id)}
                            className="text-red-600 hover:underline text-sm"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVisits;