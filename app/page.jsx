"use client";

import { useState } from 'react';
import Image from 'next/image'
import StatCard from '@/components/StatCard';
import StudentCard from '@/components/StudentCard';
import StudentDetailModal from '@/components/StudentDetailModal';
import { mockStudents } from '@/data/MockStudents';
import styles from './page.module.css';

export default function MonitorPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Filter and sort students
  const filteredStudents = mockStudents
    .filter(student => {
      if (selectedFilter === 'urgent') return student.status === 'urgent';
      if (selectedFilter === 'attention') return student.status === 'attention';
      if (selectedFilter === 'ontrack') return student.status === 'ontrack';
      return true;
    })
    .filter(student => 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.course.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const priority = { urgent: 1, attention: 2, ontrack: 3 };
      return priority[a.status] - priority[b.status];
    });

  // Calculate stats
  const stats = {
    urgent: mockStudents.filter(s => s.status === 'urgent').length,
    attention: mockStudents.filter(s => s.status === 'attention').length,
    ontrack: mockStudents.filter(s => s.status === 'ontrack').length
  };

  return (
    <div className={styles.container}>
      <div className={styles.maxWidth}>
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.logoWrapper}>
              <Image
                src="/nexy.png"
                alt="NexEd Logo"
                width={48}
                height={48}
                className={styles.logo}
              />
            </div>
            
            <div className={styles.titleWrapper}>
              <h1 className={styles.title}>
                Student Progress
              </h1>
              <p className={styles.subtitle}>
                Track learning progress and provide timely support
              </p>
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <StatCard
            type="urgent"
            count={stats.urgent}
            isActive={selectedFilter === 'urgent'}
            onClick={() => setSelectedFilter(selectedFilter === 'urgent' ? 'all' : 'urgent')}
          />
          <StatCard
            type="attention"
            count={stats.attention}
            isActive={selectedFilter === 'attention'}
            onClick={() => setSelectedFilter(selectedFilter === 'attention' ? 'all' : 'attention')}
          />
          <StatCard
            type="ontrack"
            count={stats.ontrack}
            isActive={selectedFilter === 'ontrack'}
            onClick={() => setSelectedFilter(selectedFilter === 'ontrack' ? 'all' : 'ontrack')}
          />
        </div>

        {/* Student Cards */}
        <div className={styles.studentList}>
          {filteredStudents.map((student, index) => (
            <StudentCard
              key={student.id}
              student={student}
              index={index}
              onViewDetails={() => setSelectedStudent(student)}
            />
          ))}
        </div>

        {/* Detail Modal */}
        {selectedStudent && (
          <StudentDetailModal
            student={selectedStudent}
            onClose={() => setSelectedStudent(null)}
          />
        )}
      </div>
    </div>
  );
}