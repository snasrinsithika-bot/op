import { useState } from 'react';
import { Header } from '@/components/Header/index.js';
import { Breadcrumb } from '@/components/Breadcrumb/index.js';
import { SearchPanel } from '@/components/SearchPanel/index.js';
import { WorkingHoursTable } from '@/components/Table/index.js';
import { Footer } from '@/components/Footer/index.js';

const BREADCRUMB_ITEMS = ['勤怠管理', '稼働時間一覧'];

export function OperationPage() {
  const [selectedMonth, setSelectedMonth] = useState('2026-05');
  const [employeeNameFilter, setEmployeeNameFilter] = useState('');

  return (
    <div style={styles.pageWrapper}>
      <Header />
      <Breadcrumb items={BREADCRUMB_ITEMS} />

      <main style={styles.main}>
        <SearchPanel
          month={selectedMonth}
          onMonthChange={setSelectedMonth}
          searchName={employeeNameFilter}
          onSearchNameChange={setEmployeeNameFilter}
        />
        <WorkingHoursTable searchName={employeeNameFilter} />
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#F5F5F5',
    fontFamily: "'Noto Sans JP', 'Yu Gothic', Meiryo, sans-serif",
  },
  main: {
    flex: 1,
    padding: '0 24px 24px 24px',
    display: 'flex',
    flexDirection: 'column',
  },
};
