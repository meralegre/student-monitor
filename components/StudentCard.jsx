import { Clock, XCircle, Mail, MessageSquare } from 'lucide-react';
import { getStatusConfig } from '@/lib/statusConfig';
import styles from './StudentCard.module.css';

export default function StudentCard({ student, index, onViewDetails }) {
  const config = getStatusConfig(student.status);
  const StatusIcon = config.icon;

  // Get status-specific class names
  const getStatusClass = (prefix) => {
    if (student.status === 'urgent') return styles[`${prefix}Urgent`];
    if (student.status === 'attention') return styles[`${prefix}Attention`];
    return styles[`${prefix}Ontrack`];
  };

  return (
    <div
      className={`${styles.card} ${getStatusClass('card')}`}
    >
      <div className={styles.cardContent}>
        <div className={styles.layout}>
          {/* Avatar */}
          <div className={styles.avatarSection}>
            <div className={styles.avatar}>
              {student.initials}
            </div>
            {/* Mobile: Name next to avatar */}
            <div className={styles.mobileHeader}>
              <h3 className={styles.name}>{student.name}</h3>
              <p className={styles.course}>{student.course}</p>
            </div>
          </div>

          {/* Main Content */}
          <div className={styles.mainContent}>
            {/* Desktop: Name and status */}
            <div className={styles.desktopHeader}>
              <div>
                <h3 className={styles.name}>{student.name}</h3>
                <p className={styles.course}>{student.course}</p>
              </div>
              <div className={`${styles.statusBadge} ${getStatusClass('badge')}`}>
                <StatusIcon className={styles.statusIcon} />
                {config.label}
              </div>
            </div>

            {/* Mobile: Status badge */}
            <div className={styles.mobileStatus}>
              <div className={`${styles.statusBadge} ${getStatusClass('badge')}`}>
                <StatusIcon className={styles.statusIcon} />
                {config.label}
              </div>
            </div>

            {/* Progress */}
            <div className={styles.progressSection}>
              <div className={styles.progressHeader}>
                <span className={styles.progressLabel}>Course Progress</span>
                <span className={styles.progressPercent}>{student.progress}%</span>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${student.progress}%` }}
                />
              </div>
            </div>

            {/* Metrics */}
            <div className={styles.metricsGrid}>
              <div className={styles.metric}>
                <p className={styles.metricLabel}>Last Active</p>
                <p className={styles.metricValue}>{student.lastActive}</p>
              </div>

              {student.failedAttempts > 0 && (
                <div className={styles.metric}>
                  <p className={styles.metricLabel}>
                    <XCircle className={styles.metricIcon} />
                    Failed
                  </p>
                  <p className={styles.metricValue}>{student.failedAttempts}×</p>
                </div>
              )}

              <div className={styles.metric}>
                <p className={styles.metricLabel}>Avg Session</p>
                <p className={styles.metricValue}>{student.avgSessionTime}</p>
              </div>
            </div>

            {/* Actions */}
            <div className={styles.actions}>
              <button onClick={onViewDetails} className={styles.primaryButton}>
                View Details
              </button>
              <button className={styles.secondaryButton}>
                <Mail className={styles.buttonIcon} />
                <span className={styles.buttonText}>Email</span>
              </button>
              <button className={styles.secondaryButton}>
                <MessageSquare className={styles.buttonIcon} />
                <span className={styles.buttonText}>Message</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}