'use client';

import { useState } from 'react';
import { getMatchQualityBadge, getCriticalityBadge } from '@/lib/utils';
import { MatchData } from '@/types';

export default function MatchSummary() {
  const [activeTab, setActiveTab] = useState('conclusions');

  const matchData: MatchData[] = [
    {
      category: 'Module',
      requirement: 'SAP TM',
      criticality: 'Must-Have',
      matchQuality: 'Strong',
    },
    {
      category: 'Role Type',
      requirement: 'Functional Consultant',
      criticality: 'Must-Have',
      matchQuality: 'Strong',
    },
    {
      category: 'Project Type',
      requirement: 'Implementation (8+ yrs)',
      criticality: 'Must-Have',
      matchQuality: 'Partial',
    },
    {
      category: 'System & Deployment',
      requirement: 'S/4HANA Cloud',
      criticality: 'Must-Have',
      matchQuality: 'Partial',
    },
    {
      category: 'Project Phases',
      requirement: 'Full lifecycle involvement',
      criticality: 'Must-Have',
      matchQuality: 'Partial',
    },
    {
      category: 'Business Processes',
      requirement: 'FO/FU Config, Charge Mgmt, Carrier Selection',
      criticality: 'Must-Have',
      matchQuality: 'Strong',
    },
    {
      category: 'Integration Exp',
      requirement: 'Integration with SD, MM, EWM',
      criticality: 'Must-Have',
      matchQuality: 'Strong',
    },
    {
      category: 'Development Exp',
      requirement: 'WRICEF development for FO/FU and charge mgmt',
      criticality: 'Nice-to-Have',
      matchQuality: 'Partial',
    },
  ];

  const strengths = [
    'Strong SAP TM functional expertise with FO/FU configuration and charge management.',
    'Hands-on S/4HANA exposure with multiple integrations (SD/MM/EWM).',
  ];

  const notableGaps = [
    'Limited end-to-end implementation experience compared to JD requirement.',
    'Lower S/4HANA duration than expected (2.3 yrs vs 8+ yrs required).',
  ];

  const keyMismatches = [
    'No explicit BRF+ or BOPF logic implementation mentioned.',
    'Only partial WRICEF development experience relevant to FO/FU charge management.',
  ];

  return (
    <div className="space-y-6">
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('conclusions')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ${
            activeTab === 'conclusions'
              ? 'border-purple-500 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Conclusions
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ml-8 ${
            activeTab === 'summary'
              ? 'border-purple-500 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Summary Table
        </button>
      </div>

      {activeTab === 'summary' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium">Category</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">JD Requirement</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">Criticality (JD)</th>
                  <th className="px-6 py-3 text-left text-sm font-medium">Match Quality</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {matchData.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 text-sm text-gray-900">{item.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{item.requirement}</td>
                    <td className="px-6 py-4">
                      <span className={`badge ${getCriticalityBadge(item.criticality)}`}>
                        {item.criticality}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${getMatchQualityBadge(item.matchQuality)}`}>
                        {item.matchQuality}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'conclusions' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Overall Match Score: 86% | Strong Match
            </h3>

            <div className="space-y-6">
              <div className="bg-success-50 rounded-lg p-4">
                <h4 className="font-semibold text-success-800 mb-3">Strengths / Key Matches</h4>
                <ul className="space-y-2">
                  {strengths.map((strength, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-success-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-sm text-success-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-warning-50 rounded-lg p-4">
                <h4 className="font-semibold text-warning-800 mb-3">Notable Gaps</h4>
                <ul className="space-y-2">
                  {notableGaps.map((gap, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-warning-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-sm text-warning-700">{gap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-danger-50 rounded-lg p-4">
                <h4 className="font-semibold text-danger-800 mb-3">Key Mismatches</h4>
                <ul className="space-y-2">
                  {keyMismatches.map((mismatch, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-danger-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-sm text-danger-700">{mismatch}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}