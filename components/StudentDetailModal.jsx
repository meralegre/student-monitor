import { X, AlertCircle, Clock, CheckCircle, Mail, MessageSquare, Calendar } from 'lucide-react';
import { getSuggestedActions } from '@/lib/suggestedActions';
import styles from './StudentDetailModal.module.css';

export default function StudentDetailModal({ student, onClose }) {
  if (!student) return null;

  const suggestedActions = getSuggestedActions(student.status);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.avatar}>
              {student.initials}
            </div>
            <div className={styles.headerText}>
              <h2 className={styles.name}>{student.name}</h2>
              <p className={styles.course}>{student.course}</p>
              <div className={styles.headerMeta}>
                <span>Progress: {student.progress}%</span>
                <span className={styles.separator}>•</span>
                <span>Last active: {student.lastActive}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className={styles.closeButton}>
            <X className={styles.closeIcon} />
          </button>
        </div>

        {/* Modal Content */}
        <div className={styles.content}>
          {/* Quick Stats */}
          <div className={styles.statsGrid}>
            {student.timeStuck && (
              <div className={styles.stat}>
                <p className={styles.statLabel}>
                  <Clock className={styles.statIcon} />
                  Last Active
                </p>
                <p className={styles.statValue}>{student.timeStuck}</p>
              </div>
            )}
            {student.failedAttempts > 0 && (
              <div className={styles.stat}>
                <p className={styles.statLabel}>Failed Attempts</p>
                <p className={styles.statValue}>{student.failedAttempts}×</p>
              </div>
            )}
            <div className={styles.stat}>
              <p className={styles.statLabel}>Avg Session</p>
              <p className={styles.statValue}>{student.avgSessionTime}</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>
              <Clock className={styles.titleIcon} />
              Recent Activity
            </h3>
            <div className={styles.activityList}>
              {student.details.recentActivity.map((activity, idx) => (
                <div 
                  key={idx} 
                  className={styles.activityItem}
                >
                  <div className={styles.activityContent}>
                    <div className={styles.activityMain}>
                      {activity.attempts > 0 ? (
                        <AlertCircle className={styles.activityIconFail} />
                      ) : (
                        <CheckCircle className={styles.activityIconSuccess} />
                      )}
                      <div>
                        <span className={styles.activityTopic}>{activity.topic}</span>
                        {activity.attempts > 0 && (
                          <p className={styles.activityAttempts}>
                            {activity.attempts} failed attempts
                          </p>
                        )}
                        {activity.attempts === 0 && (
                          <p className={styles.activityComplete}>✓ Completed successfully</p>
                        )}
                      </div>
                    </div>
                    <span className={styles.activityTime}>{activity.lastTry}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Struggling Areas */}
          {student.details.strugglingAreas.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                <AlertCircle className={`${styles.titleIcon} ${styles.iconDanger}`} />
                Struggling With
              </h3>
              <div className={styles.tagList}>
                {student.details.strugglingAreas.map((area, idx) => (
                  <span key={idx} className={styles.tag}>
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Strengths */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>
              <CheckCircle className={`${styles.titleIcon} ${styles.iconSuccess}`} />
              Strengths
            </h3>
            <div className={styles.tagList}>
              {student.details.strengths.map((strength, idx) => (
                <span key={idx} className={styles.tag}>
                  {strength}
                </span>
              ))}
            </div>
          </div>

          {/* Suggested Actions */}
          <div className={styles.suggestions}>
            <h3 className={styles.suggestionsTitle}>
              💡 Suggested Actions
            </h3>
            <ul className={styles.suggestionsList}>
              {suggestedActions.map((action, idx) => (
                <li key={idx} className={styles.suggestionItem}>
                  <span className={styles.bullet}>•</span>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <button className={styles.primaryAction}>
              <Mail className={styles.actionIcon} />
              Send Email
            </button>
            <button className={styles.secondaryAction}>
              <MessageSquare className={styles.actionIcon} />
              Send Message
            </button>
            <button className={styles.secondaryAction}>
              <Calendar className={styles.actionIcon} />
              Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}