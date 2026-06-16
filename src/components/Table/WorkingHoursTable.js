import { useState, useRef, useEffect } from 'react';
import { FirstPage, LastPage, ChevronLeft, ChevronRight, ArrowDropDown } from '@mui/icons-material';
import { attendanceData } from './data.js';

const STICKY_COL1_WIDTH = 80;
const STICKY_COL2_WIDTH = 130;

const FONT = "'Noto Sans JP', 'Yu Gothic', Meiryo, sans-serif";
const HEADER_BG = '#039BE5';
const BORDER_COLOR = '#E0E0E0';

function ColumnHeaderDropdown({ label }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('有給で管理');
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const options = ['有給で管理', '打刻時間情報で管理'];

  return (
    <div
      ref={ref}
      onClick={() => setOpen(v => !v)}
      style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer', userSelect: 'none' }}
    >
      <span>{label}</span>
      <ArrowDropDown style={{ fontSize: 18, marginLeft: 2 }} />
      {open && (
        <div
          onClick={e => e.stopPropagation()}
          style={dropdownMenuStyle}
        >
          {options.map(opt => (
            <button
              key={opt}
              onClick={() => { setSelected(opt); setOpen(false); }}
              style={{
                ...dropdownOptionStyle,
                backgroundColor: selected === opt ? '#E3F2FD' : 'transparent',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F5F5F5')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = selected === opt ? '#E3F2FD' : 'transparent')}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function CellDropdown({ value }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div
      ref={ref}
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', width: '100%' }}
    >
      <span style={{ marginRight: 4 }}>{value}</span>
      <button
        onClick={() => setOpen(v => !v)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', color: '#555' }}
        aria-label="管理方法を選択"
      >
        <ArrowDropDown style={{ fontSize: 18 }} />
      </button>
      {open && (
        <div style={{ ...dropdownMenuStyle, top: '100%', right: 0 }}>
          {['有給で管理', '打刻時間情報で管理'].map(opt => (
            <button
              key={opt}
              onClick={() => setOpen(false)}
              style={dropdownOptionStyle}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F5F5F5')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function WorkingHoursTable({ searchName }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filtered = attendanceData.filter(row =>
    row.name.toLowerCase().includes(searchName.toLowerCase()) ||
    row.employeeId.includes(searchName)
  );

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const startIndex = (currentPage - 1) * rowsPerPage;
  const visibleRows = filtered.slice(startIndex, startIndex + rowsPerPage);

  const endIndex = Math.min(startIndex + rowsPerPage, totalItems);
  const rangeLabel = totalItems > 0 ? `${startIndex + 1}-${endIndex} 全${totalItems}件` : '0件';

  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages && totalItems > 0;

  return (
    <div style={tableContainerStyle}>
      <div style={scrollWrapperStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={{ ...thBase, ...stickyCol1Header, textAlign: 'left' }}>社員ID</th>
              <th style={{ ...thBase, ...stickyCol2Header, textAlign: 'left' }}>氏名</th>
              <th style={{ ...thBase, textAlign: 'right' }}>勤務日数</th>
              <th style={{ ...thBase, textAlign: 'right' }}>休日日数</th>
              <th style={{ ...thBase, textAlign: 'right' }}>特別休暇</th>
              <th style={{ ...thBase, textAlign: 'right' }}>欠勤日数</th>
              <th style={{ ...thBase, textAlign: 'right', minWidth: 210 }}>総稼働時間（実労働＋有給）</th>
              <th style={{ ...thBase, textAlign: 'right', minWidth: 180 }}>残業時間（有休日含む）</th>
              <th style={{ ...thBase, textAlign: 'right', minWidth: 160 }}>年間総残業時間</th>
              <th style={{ ...thBase, textAlign: 'right', minWidth: 150 }}>45時間超過回数</th>
              <th style={{ ...thBase, textAlign: 'right' }}>打刻修正回数</th>
              <th style={{ ...thBase, textAlign: 'left', minWidth: 200 }}>打刻修正理由</th>
              <th style={{ ...thBase, textAlign: 'right' }}>有給取得日数</th>
              <th style={{ ...thBase, textAlign: 'right' }}>有給取得月</th>
              <th style={{ ...thBase, textAlign: 'right', minWidth: 190, cursor: 'pointer' }}>
                <ColumnHeaderDropdown label="年間有給消化率" />
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map(row => (
              <TableRow key={row.id} row={row} />
            ))}
            {visibleRows.length === 0 && (
              <tr>
                <td colSpan={15} style={{ textAlign: 'center', padding: '32px 16px', color: '#9E9E9E', fontSize: 14 }}>
                  データが見つかりません
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={paginationBarStyle}>
        <span style={{ fontSize: 14, color: '#555' }}>1ページあたりの行数:</span>
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          <select
            value={rowsPerPage}
            onChange={e => { setRowsPerPage(Number(e.target.value)); setCurrentPage(1); }}
            style={selectStyle}
            aria-label="1ページの表示件数"
          >
            {[5, 10, 20, 50].map(n => <option key={n} value={n}>{n}行</option>)}
          </select>
          <ArrowDropDown style={{ position: 'absolute', right: 4, pointerEvents: 'none', fontSize: 18, color: '#555' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <PaginationButton onClick={() => setCurrentPage(1)} disabled={!canGoPrev} label="最初のページ">
            <FirstPage style={{ fontSize: 20 }} />
          </PaginationButton>
          <PaginationButton onClick={() => setCurrentPage(p => p - 1)} disabled={!canGoPrev} label="前のページ">
            <ChevronLeft style={{ fontSize: 20 }} />
          </PaginationButton>
          <span style={{ padding: '0 12px', fontSize: 14, color: '#555', minWidth: 130, textAlign: 'center' }}>
            {rangeLabel}
          </span>
          <PaginationButton onClick={() => setCurrentPage(p => p + 1)} disabled={!canGoNext} label="次のページ">
            <ChevronRight style={{ fontSize: 20 }} />
          </PaginationButton>
          <PaginationButton onClick={() => setCurrentPage(totalPages)} disabled={!canGoNext} label="最後のページ">
            <LastPage style={{ fontSize: 20 }} />
          </PaginationButton>
        </div>
      </div>
    </div>
  );
}

function TableRow({ row }) {
  const [hovered, setHovered] = useState(false);

  return (
    <tr
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ backgroundColor: hovered ? '#F5F5F5' : 'transparent', cursor: 'pointer' }}
    >
      <td style={{ ...tdBase, ...stickyCol1Cell, textAlign: 'left', backgroundColor: hovered ? '#F5F5F5' : '#ffffff' }}>
        {row.employeeId}
      </td>
      <td style={{ ...tdBase, ...stickyCol2Cell, textAlign: 'left', backgroundColor: hovered ? '#F5F5F5' : '#ffffff' }}>
        {row.name}
      </td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.workDays.toFixed(1)}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.holidayDays.toFixed(1)}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.specialLeave.toFixed(1)}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.absentDays.toFixed(1)}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.totalWorkHours}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.overtimeHours}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.annualOvertimeHours}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.overtime45ExceedCount}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.clockCorrectionCount}</td>
      <td style={{ ...tdBase, textAlign: 'left' }}>{row.clockCorrectionReason}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.paidLeaveDays.toFixed(1)}</td>
      <td style={{ ...tdBase, textAlign: 'right' }}>{row.paidLeaveMonth}</td>
      <td style={{ ...tdBase, textAlign: 'right', paddingRight: 8 }}>
        <CellDropdown value={row.annualPaidLeaveRate} />
      </td>
    </tr>
  );
}

function PaginationButton({ onClick, disabled, label, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      style={{
        background: 'none', border: 'none', cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.3 : 1, display: 'flex', alignItems: 'center', padding: 4,
        borderRadius: 4,
        color: '#333',
      }}
    >
      {children}
    </button>
  );
}

const thBase = {
  backgroundColor: HEADER_BG,
  color: '#ffffff',
  fontSize: 13,
  fontWeight: 500,
  padding: '12px 16px',
  whiteSpace: 'nowrap',
  border: '1px solid rgba(255,255,255,0.15)',
  position: 'sticky',
  top: 0,
  zIndex: 3,
  fontFamily: FONT,
};

const stickyCol1Header = {
  position: 'sticky',
  left: 0,
  zIndex: 5,
  minWidth: STICKY_COL1_WIDTH,
  width: STICKY_COL1_WIDTH,
};

const stickyCol2Header = {
  position: 'sticky',
  left: STICKY_COL1_WIDTH,
  zIndex: 5,
  minWidth: STICKY_COL2_WIDTH,
  width: STICKY_COL2_WIDTH,
};

const tdBase = {
  fontSize: 14,
  color: '#333',
  padding: '12px 16px',
  borderBottom: `1px solid ${BORDER_COLOR}`,
  whiteSpace: 'nowrap',
  fontFamily: FONT,
};

const stickyCol1Cell = {
  position: 'sticky',
  left: 0,
  zIndex: 2,
  minWidth: STICKY_COL1_WIDTH,
  width: STICKY_COL1_WIDTH,
};

const stickyCol2Cell = {
  position: 'sticky',
  left: STICKY_COL1_WIDTH,
  zIndex: 2,
  minWidth: STICKY_COL2_WIDTH,
  width: STICKY_COL2_WIDTH,
};

const tableContainerStyle = {
  backgroundColor: '#ffffff',
  borderRadius: 8,
  boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
  overflow: 'hidden',
  fontFamily: FONT,
};

const scrollWrapperStyle = {
  overflowX: 'auto',
  overflowY: 'auto',
  maxHeight: 'calc(100vh - 280px)',
};

const tableStyle = {
  borderCollapse: 'collapse',
  minWidth: 'max-content',
  width: '100%',
};

const paginationBarStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: '12px 16px',
  borderTop: `1px solid ${BORDER_COLOR}`,
  backgroundColor: '#FAFAFA',
  gap: 16,
  fontFamily: FONT,
};

const selectStyle = {
  appearance: 'none',
  border: '1px solid #ccc',
  borderRadius: 4,
  padding: '4px 28px 4px 10px',
  fontSize: 14,
  color: '#333',
  backgroundColor: '#ffffff',
  cursor: 'pointer',
  fontFamily: FONT,
};

const dropdownMenuStyle = {
  position: 'absolute',
  top: '100%',
  right: 0,
  zIndex: 100,
  backgroundColor: '#ffffff',
  boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
  borderRadius: 4,
  minWidth: 220,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
};

const dropdownOptionStyle = {
  display: 'block',
  width: '100%',
  textAlign: 'left',
  padding: '10px 16px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontSize: 14,
  color: '#333',
  fontFamily: FONT,
};
