// src/utils/helpers.js
import { formatDistanceToNow } from 'date-fns';

export const formatLastActive = (dateString) => {
  return formatDistanceToNow(new Date(dateString), { addSuffix: true });
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'urgent':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'attention':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'on-track':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export const getStatusLabel = (status) => {
  switch (status) {
    case 'urgent':
      return 'Urgent';
    case 'attention':
      return 'Needs Attention';
    case 'on-track':
      return 'On Track';
    default:
      return 'Unknown';
  }
};