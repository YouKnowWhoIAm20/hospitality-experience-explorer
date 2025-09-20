'use client';

import { getMatchQualityBadge } from '@/lib/utils';

export default function Overview() {
  const overviewData = [
    {
      label: 'SAP TM Functional',
      status: 'Strong',
    },
    {
      label: 'E2E Implementation',
      status: 'Strong',
    },
    {
      label: 'S/4 HANA On Premise',
      status: 'Strong',
    },
    {
      label: 'SAP TM Functional',
      status: 'Partial',
    },
    {
      label: 'Key Business Process',
      status: 'Partial',
    },
    {
      label: 'Key Integration Experience',
      status: 'Strong',
    },
    {
      label: 'Key Project Phases',
      status: 'Strong',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">
          Job Title: SAP TM Functional Consultant
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        {overviewData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-sm text-gray-700">{item.label}</span>
            <span className={`badge ${getMatchQualityBadge(item.status)} capitalize`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}