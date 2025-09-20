'use client';

import { useState } from 'react';
import { getMatchQualityBadge } from '@/lib/utils';
import { AdditionalRequirement } from '@/types';
import { CheckCircle, XCircle } from 'lucide-react';

export default function AdditionalRequirements() {
  const [activeTab, setActiveTab] = useState('summary');

  const additionalRequirements: AdditionalRequirement[] = [
    {
      requirement: 'Ability to lead workshops and train users',
      matchQuality: 'Strong',
      jdRequirement: 'SAP TM',
    },
    {
      requirement: 'Experience with SAP CPI for integrations',
      matchQuality: 'Missing',
      jdRequirement: 'Functional Consultant',
    },
    {
      requirement: 'Stakeholder communication and documentation skills',
      matchQuality: 'Strong',
      jdRequirement: 'Implementation (8+ yrs)',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('summary')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ${
            activeTab === 'summary'
              ? 'border-purple-500 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Summary Table
        </button>
        <button
          onClick={() => setActiveTab('conclusions')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ml-8 ${
            activeTab === 'conclusions'
              ? 'border-purple-500 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Conclusions
        </button>
      </div>

      {activeTab === 'summary' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium">JD Requirement</th>
                  <th className="px-6 py-3 text-center text-sm font-medium">Match Quality</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">JD Requirement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {additionalRequirements.map((req, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4">
                      <div className="border border-blue-300 border-dashed rounded p-2 bg-blue-50">
                        <span className="text-sm text-blue-800">{req.requirement}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center">
                        {req.matchQuality === 'Strong' ? (
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-success-500" />
                            <span className={`badge ${getMatchQualityBadge(req.matchQuality)}`}>
                              {req.matchQuality}
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <XCircle className="w-5 h-5 text-danger-500" />
                            <span className={`badge ${getMatchQualityBadge(req.matchQuality)}`}>
                              {req.matchQuality}
                            </span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="border border-blue-300 border-dashed rounded p-2 bg-blue-50">
                        <span className="text-sm text-blue-800">{req.jdRequirement}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'conclusions' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-success-500" />
              <span className="text-sm text-gray-700">
                Strong leadership and training capabilities demonstrated across multiple projects
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-danger-500" />
              <span className="text-sm text-gray-700">
                Limited experience with SAP CPI for cloud integrations
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-success-500" />
              <span className="text-sm text-gray-700">
                Excellent stakeholder management and documentation skills
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}