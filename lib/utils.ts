import { Experience } from '@/types';

export function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export function formatDuration(duration: string): string {
  return duration;
}

export function getPropertyTypeColor(type: string): string {
  switch (type.toLowerCase()) {
    case 'business':
      return 'bg-blue-100 text-blue-800';
    case 'heritage':
      return 'bg-amber-100 text-amber-800';
    case 'resort':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export function getMatchQualityBadge(quality: string): string {
  switch (quality.toLowerCase()) {
    case 'strong':
      return 'badge-strong';
    case 'partial':
      return 'badge-partial';
    case 'missing':
      return 'badge-missing';
    default:
      return 'badge bg-gray-100 text-gray-800';
  }
}

export function getCriticalityBadge(criticality: string): string {
  switch (criticality.toLowerCase()) {
    case 'must-have':
      return 'badge-must-have';
    case 'nice-to-have':
      return 'badge-nice-to-have';
    default:
      return 'badge bg-gray-100 text-gray-800';
  }
}

export function getTechnicalLevelBadge(level: string): string {
  switch (level.toLowerCase()) {
    case 'expert':
      return 'badge-expert';
    case 'advanced':
      return 'badge-advanced';
    default:
      return 'badge bg-gray-100 text-gray-800';
  }
}

export function calculateAverageRating(feedback: number[]): number {
  if (!feedback || feedback.length === 0) return 0;
  return feedback.reduce((sum, rating) => sum + rating, 0) / feedback.length;
}

export function filterExperiences(experiences: Experience[], filters: {
  propertyType?: string;
  year?: string;
  flagship?: boolean;
}): Experience[] {
  return experiences.filter(exp => {
    if (filters.propertyType && exp.propertyType !== filters.propertyType) {
      return false;
    }
    if (filters.year && exp.duration !== filters.year) {
      return false;
    }
    if (filters.flagship !== undefined && exp.isFlagship !== filters.flagship) {
      return false;
    }
    return true;
  });
}