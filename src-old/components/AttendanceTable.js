import { useState, useMemo } from 'react'
import React from 'react'
import { Box, Paper, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Select, MenuItem } from '@mui/material'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'

const mockData = [
  { id: 1, name: 'Taro Yamada', workingDays: 20.0, daysOff: 0.0, specialLeave: 2.0, absentDays: 2.0, totalOperatingHours: '155:00:00.000', overtimeHours: '00:00:00.000', annualOvertimeHours: '98:30:00', exceedingCount: 'Not eligible for managers', corrections: 20, correctionReason: 'Forgot to clock in×20', paidLeaveDays: 34.5, paidLeaveMonth: 'April', annualConsumptionRate: 5.5 },
  { id: 2, name: 'Hanako Suzuki', workingDays: 21.0, daysOff: 0.0, specialLeave: 1.0, absentDays: 1.0, totalOperatingHours: '168:30:00.000', overtimeHours: '05:30:00.000', annualOvertimeHours: '110:15:00', exceedingCount: '2 times', corrections: 15, correctionReason: 'Forgot to clock out×15', paidLeaveDays: 28.0, paidLeaveMonth: 'May', annualConsumptionRate: 4.8 },
  { id: 3, name: 'Jiro Tanaka', workingDays: 20.0, daysOff: 0.0, specialLeave: 2.0, absentDays: 2.0, totalOperatingHours: '155:00:00.000', overtimeHours: '00:00:00.000', annualOvertimeHours: '98:30:00', exceedingCount: 'Not eligible for managers', corrections: 20, correctionReason: 'Forgot to clock in×20', paidLeaveDays: 34.5, paidLeaveMonth: 'April', annualConsumptionRate: 5.5 },
  { id: 4, name: 'Yuki Sato', workingDays: 19.0, daysOff: 1.0, specialLeave: 2.0, absentDays: 1.0, totalOperatingHours: '152:15:00.000', overtimeHours: '02:00:00.000', annualOvertimeHours: '94:45:00', exceedingCount: 'Not eligible for managers', corrections: 8, correctionReason: 'Forgot to clock in×8', paidLeaveDays: 32.0, paidLeaveMonth: 'March', annualConsumptionRate: 4.3 },
  { id: 5, name: 'Akira Kobayashi', workingDays: 21.0, daysOff: 0.0, specialLeave: 1.0, absentDays: 0.0, totalOperatingHours: '171:30:00.000', overtimeHours: '08:30:00.000', annualOvertimeHours: '115:00:00', exceedingCount: '3 times', corrections: 12, correctionReason: 'Forgot to clock out×12', paidLeaveDays: 30.0, paidLeaveMonth: 'June', annualConsumptionRate: 5.1 },
]

const headers = [
  { key: 'id', label: '社員ID', width: '80px', align: 'left', sticky: true },
  { key: 'name', label: '氏名', width: '120px', align: 'left', sticky: true },
  { key: 'workingDays', label: '勤務日数', width: '100px', align: 'right' },
  { key: 'daysOff', label: '休日日数', width: '100px', align: 'right' },
  { key: 'specialLeave', label: '特別休暇', width: '100px', align: 'right' },
  { key: 'absentDays', label: '欠勤日数', width: '100px', align: 'right' },
  { key: 'totalOperatingHours', label: '総稼働時間（実労働＋有給）', width: '180px', align: 'right' },
  { key: 'overtimeHours', label: '残業時間（有休日含む）', width: '150px', align: 'right' },
  { key: 'annualOvertimeHours', label: '年間総残業時間', width: '140px', align: 'right' },
  { key: 'exceedingCount', label: '45時間超過回数', width: '140px', align: 'right' },
  { key: 'corrections', label: '打刻修正回数', width: '120px', align: 'right' },
  { key: 'correctionReason', label: '打刻修正理由', width: '150px', align: 'left' },
  { key: 'paidLeaveDays', label: '有給取得日数', width: '120px', align: 'right' },
  { key: 'paidLeaveMonth', label: '有給取得月', width: '100px', align: 'right' },
  { key: 'annualConsumptionRate', label: '年間有給消化率', width: '140px', align: 'right', hasFilter: true },
]

function AttendanceTable() {
  const [month, setMonth] = useState('2026年05月')
  const [searchName, setSearchName] = useState('')
  const [filterOption, setFilterOption] = useState('leave-managed')

  const filteredData = useMemo(() => {
    return mockData.filter((item) =>
      item.name.toLowerCase().includes(searchName.toLowerCase())
    )
  }, [searchName])

  return React.createElement(
    Box,
    { sx: { bgcolor: 'white', borderRadius: '0', boxShadow: 'none', m: 0, height: '100%', display: 'flex', flexDirection: 'column' } },
    // Filters Section
    React.createElement(
      Box,
      { sx: { px: 2, py: 1.5, borderBottom: '1px solid #e0e0e0', display: 'flex', gap: 3, alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 } },
      // Month Selector
      React.createElement(
        Box,
        { sx: { display: 'flex', alignItems: 'center', gap: 1 } },
        React.createElement(TextField, {
          type: 'text',
          value: month,
          onChange: (e) => setMonth(e.target.value),
          InputProps: { 
            endAdornment: React.createElement(CalendarTodayIcon, { sx: { fontSize: '20px', cursor: 'pointer', color: '#666' } })
          },
          sx: { 
            '& .MuiOutlinedInput-root': { borderRadius: '4px', height: '38px', bgcolor: '#fafafa' }, 
            width: '180px',
            '& .MuiOutlinedInput-input': { padding: '8px 12px', fontSize: '14px' },
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d0d0d0' }
          },
        })
      ),
      // Search by Name
      React.createElement(TextField, {
        placeholder: 'Search by Name',
        value: searchName,
        onChange: (e) => setSearchName(e.target.value),
        variant: 'outlined',
        sx: { 
          flex: 1, 
          maxWidth: '600px', 
          '& .MuiOutlinedInput-root': { borderRadius: '4px', height: '38px', bgcolor: '#fafafa' },
          '& .MuiOutlinedInput-input': { padding: '8px 12px', fontSize: '14px' },
          '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d0d0d0' }
        },
        InputProps: { 
          startAdornment: React.createElement('span', { style: { marginRight: '8px', color: '#999', fontSize: '16px' } }, '🔍') 
        },
      })
    ),
    // Table
    React.createElement(
      TableContainer,
      {
        sx: {
          flex: 1,
          overflow: 'auto',
          bgcolor: 'white',
          '&::-webkit-scrollbar': { height: '10px', width: '10px' },
          '&::-webkit-scrollbar-track': { background: '#f1f1f1' },
          '&::-webkit-scrollbar-thumb': { background: '#bdbdbd', borderRadius: '5px' },
          '&::-webkit-scrollbar-thumb:hover': { background: '#999' },
        },
      },
      React.createElement(
        Table,
        { stickyHeader: true },
        // Table Head
        React.createElement(
          TableHead,
          null,
          React.createElement(
            TableRow,
            { sx: { bgcolor: '#039BE5' } },
            headers.map((header) =>
              React.createElement(
                TableCell,
                {
                  key: header.key,
                  align: header.align,
                  sx: {
                    width: header.width,
                    minWidth: header.width,
                    bgcolor: '#039BE5',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '13px',
                    padding: '10px 12px',
                    position: header.sticky ? 'sticky' : 'static',
                    left: header.key === 'id' ? '0' : header.key === 'name' ? '80px' : undefined,
                    zIndex: header.sticky ? 3 : 0,
                    borderBottom: '1px solid #0277BD',
                    fontFamily: "'Noto Sans JP', 'Yu Gothic', 'Meiryo', sans-serif",
                    whiteSpace: 'nowrap',
                  },
                },
                React.createElement(
                  Box,
                  { sx: { display: 'flex', alignItems: 'center', justifyContent: header.align === 'right' ? 'flex-end' : 'flex-start' } },
                  header.label,
                  header.hasFilter &&
                    React.createElement(
                      Select,
                      {
                        value: filterOption,
                        onChange: (e) => setFilterOption(e.target.value),
                        size: 'small',
                        sx: {
                          ml: 1,
                          color: 'white',
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
                          '& .MuiSvgIcon-root': { color: 'white' },
                          fontSize: '12px',
                          height: '24px',
                        },
                      },
                      React.createElement(MenuItem, { value: 'leave-managed' }, '・有給で管理'),
                      React.createElement(MenuItem, { value: 'clockin-managed' }, '・打刻時間情報で管理')
                    )
                )
              )
            )
          )
        ),
        // Table Body
        React.createElement(
          TableBody,
          null,
          filteredData.map((row) =>
            React.createElement(
              TableRow,
              {
                key: row.id,
                sx: {
                  '&:hover': { bgcolor: '#f5f5f5' },
                  '&:nth-of-type(odd)': { bgcolor: '#fafafa' },
                },
              },
              headers.map((header) =>
                React.createElement(
                  TableCell,
                  {
                    key: `${row.id}-${header.key}`,
                    align: header.align,
                    sx: {
                      width: header.width,
                      minWidth: header.width,
                      padding: '10px 12px',
                      fontSize: '13px',
                      position: header.sticky ? 'sticky' : 'static',
                      left: header.key === 'id' ? '0' : header.key === 'name' ? '80px' : undefined,
                      bgcolor: header.sticky ? 'white' : 'inherit',
                      zIndex: header.sticky ? 2 : 0,
                      borderBottom: '1px solid #f0f0f0',
                      fontFamily: "'Noto Sans JP', 'Yu Gothic', 'Meiryo', sans-serif",
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    },
                  },
                  row[header.key]
                )
              )
            )
          )
        )
      )
    ),
    // Pagination Footer
    React.createElement(
      Box,
      { sx: { px: 2, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e0e0e0', bgcolor: 'white', flexShrink: 0 } },
      React.createElement(
        Box,
        { sx: { display: 'flex', alignItems: 'center', gap: 1 } },
        React.createElement('span', { style: { fontSize: '13px', color: '#666' } }, 'Number of lines per page:'),
        React.createElement(
          Select,
          {
            value: '10',
            size: 'small',
            sx: { width: '90px', fontSize: '13px', ml: 1 },
          },
          React.createElement(MenuItem, { value: '10' }, '10 lines'),
          React.createElement(MenuItem, { value: '20' }, '20 lines'),
          React.createElement(MenuItem, { value: '50' }, '50 lines')
        )
      ),
      React.createElement(
        Box,
        { sx: { display: 'flex', alignItems: 'center', gap: 2 } },
        React.createElement(Button, { size: 'small', variant: 'outlined', sx: { minWidth: '32px', height: '32px' } }, '<'),
        React.createElement('span', { style: { fontSize: '13px', color: '#666', minWidth: '140px', textAlign: 'center' } }, '1-6 Total 6 items'),
        React.createElement(Button, { size: 'small', variant: 'outlined', sx: { minWidth: '32px', height: '32px' } }, '>')
      )
    )
  )
}

export default AttendanceTable
