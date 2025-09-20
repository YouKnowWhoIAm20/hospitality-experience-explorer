'use client';

import { BarChart3, FileText, Grid, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const sidebarItems = [
  {
    id: 'overview',
    label: 'Overview',
    icon: BarChart3,
  },
  {
    id: 'match-summary',
    label: 'Overall Match Summary',
    icon: FileText,
  },
  {
    id: 'sap-experience',
    label: 'SAP TM Functional Experience Match',
    icon: Grid,
  },
  {
    id: 'granular-details',
    label: 'Granular Section-Wise Details',
    icon: FileText,
  },
  {
    id: 'additional-requirements',
    label: 'Additional JD Requirements Match',
    icon: Settings,
  },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="border-2 border-dashed border-blue-300 rounded-lg p-3 bg-blue-50">
          <h2 className="text-purple-600 font-semibold text-sm">Experience Matching Checks</h2>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={cn(
                'sidebar-item relative',
                activeSection === item.id ? 'active' : ''
              )}
            >
              <Icon className="w-4 h-4 mr-3" />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}