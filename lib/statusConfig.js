import { AlertCircle, TrendingDown, CheckCircle } from 'lucide-react';

export function getStatusConfig(status) {
  const configs = {
    urgent: {
      icon: AlertCircle,
      label: 'Urgent',
    },
    attention: {
      icon: TrendingDown,
      label: 'Needs Attention',
    },
    ontrack: {
      icon: CheckCircle,
      label: 'On Track',
    }
  };

  return configs[status] || configs.ontrack;
}