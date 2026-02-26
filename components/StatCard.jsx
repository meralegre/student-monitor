import { AlertCircle, TrendingDown, CheckCircle } from 'lucide-react';
import styles from './StatCard.module.css';

export default function StatCard({ type, count, isActive, onClick }) {
  const configs = {
    urgent: {
      label: 'Urgent Help Needed',
      description: 'Requires immediate attention',
      icon: AlertCircle,
    },
    attention: {
      label: 'Needs Attention',
      description: 'Monitor closely',
      icon: TrendingDown,
    },
    ontrack: {
      label: 'On Track',
      description: 'Progressing well',
      icon: CheckCircle,
    }
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <button
      onClick={onClick}
      data-type={type}
      className={`${styles.card} ${isActive ? styles.active : ''}`}
    >
      <div className={styles.content}>
        <div className={styles.main}>
          <div className={styles.iconWrapper}>
            <Icon className={styles.icon} />
          </div>
          <div className={styles.textWrapper}>
            <p className={styles.label}>{config.label}</p>
            <p className={styles.count}>{count}</p>
          </div>
        </div>
        <div className={styles.description}>{config.description}</div>
      </div>
    </button>
  );
}