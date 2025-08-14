import React, { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { FileText, Download, User, Calendar } from 'lucide-react';
import { carePlansAPI } from '../../services/api';

const CarePlans = () => {
  const [carePlans, setCarePlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCarePlans = async () => {
      try {
        const data = await carePlansAPI.getCarePlans();
        setCarePlans(data);
      } catch (error) {
        console.error('Error fetching care plans:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCarePlans();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-800 bg-green-100';
      case 'completed':
        return 'text-blue-800 bg-blue-100';
      case 'draft':
        return 'text-yellow-800 bg-yellow-100';
      default:
        return 'text-gray-800 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Care Plans</h1>
      </div>

      {carePlans.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No care plans</h3>
          <p className="mt-1 text-sm text-gray-500">Your care plans will appear here once created by your healthcare provider.</p>
        </div>
      ) : (
        <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Your Care Plans
            </h3>
          </div>
          <ul className="divide-y divide-gray-200">
            {carePlans.map((carePlan) => (
              <li key={carePlan.id} className="px-6 py-6 hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-lg font-medium text-gray-900 truncate">
                          {carePlan.title}
                        </h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(carePlan.status)}`}>
                          {carePlan.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                        <div>
                          <div className="flex items-center mb-1">
                            <User className="h-4 w-4 mr-1" />
                            <span><strong>Provider:</strong> {carePlan.doctor}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span><strong>Created:</strong> {format(parseISO(carePlan.createdDate), 'MMM d, yyyy')}</span>
                          </div>
                        </div>
                        <div>
                          <p><strong>Last Updated:</strong> {format(parseISO(carePlan.lastUpdated), 'MMM d, yyyy')}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="inline-flex items-center px-3 py-2 border border-blue-300 shadow-sm text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200">
                      <FileText className="h-4 w-4 mr-1" />
                      View Plan
                    </button>
                    <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200">
                      <Download className="h-4 w-4 mr-1" />
                      Download PDF
                    </button>
                  </div>
                </div>

                {/* Care Plan Preview */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Plan Overview</h5>
                  <div className="text-sm text-gray-600 space-y-2">
                    <div>
                      <strong>Condition:</strong> Type 2 Diabetes Mellitus
                    </div>
                    <div>
                      <strong>Goals:</strong>
                      <ul className="list-disc list-inside ml-4 mt-1">
                        <li>Maintain HbA1c below 7%</li>
                        <li>Regular blood glucose monitoring</li>
                        <li>Weight management and exercise program</li>
                        <li>Medication adherence</li>
                      </ul>
                    </div>
                    <div>
                      <strong>Next Review:</strong> January 15, 2025
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CarePlans;