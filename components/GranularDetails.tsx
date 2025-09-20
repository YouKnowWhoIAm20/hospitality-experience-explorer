'use client';

import { useState } from 'react';
import { getTechnicalLevelBadge } from '@/lib/utils';
import { TechnicalSkill } from '@/types';

export default function GranularDetails() {
  const [activeTab, setActiveTab] = useState('wricef-dev');

  const technicalSkills: TechnicalSkill[] = [
    {
      category: 'TM — Planning',
      objectName: 'Z_FO_SETTLEMENT_REPORT',
      jdRequiredLevel: 'Expert',
      resumeLevel: 'Expert',
    },
    {
      category: 'TM — Execution',
      objectName: 'TM_EWM_IDOC_INT',
      jdRequiredLevel: 'Expert',
      resumeLevel: 'Expert',
    },
    {
      category: 'EWM',
      objectName: 'Z_DELIVERY_NOTE_FORM',
      jdRequiredLevel: 'Advanced',
      resumeLevel: 'Advanced',
    },
  ];

  const tabs = [
    { id: 'wricef-dev', label: 'WRICEF Dev Experience' },
    { id: 'project-phases', label: 'Project Phases Experience' },
    { id: 'business-process', label: 'Business Process Experience' },
    { id: 'integration', label: 'Integration Experience' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex border-b border-gray-200 space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium border-b-2 ${
              activeTab === tab.id
                ? 'border-purple-500 text-purple-600 bg-purple-50'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex border-b border-gray-200">
        <button className="px-4 py-2 text-sm font-medium border-b-2 border-purple-500 text-purple-600">
          Summary Table
        </button>
        <button className="px-4 py-2 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700 ml-8">
          Conclusions
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium">Category</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Object Name / Activity</th>
                <th className="px-6 py-3 text-left text-sm font-medium">JD Required Level</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Resume Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {technicalSkills.map((skill, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 text-sm text-gray-900">{skill.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{skill.objectName}</td>
                  <td className="px-6 py-4">
                    <span className={`badge ${getTechnicalLevelBadge(skill.jdRequiredLevel)}`}>
                      {skill.jdRequiredLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`badge ${getTechnicalLevelBadge(skill.resumeLevel)}`}>
                      {skill.resumeLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}