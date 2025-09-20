'use client';

import { useState } from 'react';
import { SAPProject } from '@/types';

export default function SAPExperience() {
  const [activeTab, setActiveTab] = useState('sap-tm');

  const sapProjects: SAPProject[] = [
    {
      project: 'TM Implementation A',
      client: 'DHL',
      duration: 2,
      role: 'SAP TM Lead',
    },
    {
      project: 'TM Rollout B',
      client: 'Maersk',
      duration: 1.5,
      role: 'SAP TM Consultant',
    },
    {
      project: 'TM Upgrade C',
      client: 'FedEx',
      duration: 0.8,
      role: 'SAP TM Architect',
    },
    {
      project: 'TM Support D',
      client: 'UPS',
      duration: 1,
      role: 'SAP TM Consultant',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex border-b border-gray-200 space-x-8">
        <button
          onClick={() => setActiveTab('sap-tm')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ${
            activeTab === 'sap-tm'
              ? 'border-purple-500 text-purple-600 bg-purple-50'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          SAP TM Functional
        </button>
        <button
          onClick={() => setActiveTab('implementation')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ${
            activeTab === 'implementation'
              ? 'border-purple-500 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Implementation
        </button>
        <button
          onClick={() => setActiveTab('s4-hana')}
          className={`px-4 py-2 text-sm font-medium border-b-2 ${
            activeTab === 's4-hana'
              ? 'border-purple-500 text-purple-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          S/4 HANA
        </button>
      </div>

      <div className="flex border-b border-gray-200">
        <button
          className="px-4 py-2 text-sm font-medium border-b-2 border-purple-500 text-purple-600"
        >
          Summary Table
        </button>
        <button
          className="px-4 py-2 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700 ml-8"
        >
          Conclusions
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium">Project</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Client</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Duration (yrs)</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sapProjects.map((project, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 text-sm text-gray-900">{project.project}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{project.client}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{project.duration}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{project.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}