import { Search } from '@mui/icons-material';

function formatMonthJapanese(isoMonth) {
  if (!isoMonth) return '';
  const [year, month] = isoMonth.split('-');
  return `${year}年${month}月`;
}

export function SearchPanel({ month, onMonthChange, searchName, onSearchNameChange }) {
  return (
    <div style={styles.container}>
      <div style={styles.monthPickerWrapper}>
        <input
          type="month"
          value={month}
          onChange={e => onMonthChange(e.target.value)}
          style={styles.monthInput}
          aria-label="対象月を選択"
        />
        <span style={styles.monthLabel}>{formatMonthJapanese(month)}</span>
        <span style={styles.calendarIcon} aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </span>
      </div>

      <div style={styles.nameSearchWrapper}>
        <Search style={styles.searchIcon} />
        <input
          type="text"
          value={searchName}
          onChange={e => onSearchNameChange(e.target.value)}
          placeholder="氏名検索"
          style={styles.nameInput}
          aria-label="氏名で検索"
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '16px 0',
    fontFamily: "'Noto Sans JP', 'Yu Gothic', Meiryo, sans-serif",
  },
  monthPickerWrapper: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
  },
  monthInput: {
    padding: '7px 36px 7px 12px',
    border: '1px solid #BDBDBD',
    borderRadius: 4,
    fontSize: 14,
    color: 'transparent',
    cursor: 'pointer',
    width: 160,
    fontFamily: "'Noto Sans JP', 'Yu Gothic', Meiryo, sans-serif",
    backgroundColor: '#ffffff',
  },
  monthLabel: {
    position: 'absolute',
    left: 12,
    pointerEvents: 'none',
    fontSize: 14,
    color: '#333',
  },
  calendarIcon: {
    position: 'absolute',
    right: 10,
    pointerEvents: 'none',
    color: '#666',
    display: 'flex',
    alignItems: 'center',
  },
  nameSearchWrapper: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 10,
    fontSize: 20,
    color: '#9E9E9E',
  },
  nameInput: {
    padding: '7px 12px 7px 36px',
    border: '1px solid #BDBDBD',
    borderRadius: 4,
    fontSize: 14,
    color: '#333',
    width: 280,
    fontFamily: "'Noto Sans JP', 'Yu Gothic', Meiryo, sans-serif",
    backgroundColor: '#ffffff',
  },
};
