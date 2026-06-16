import { useState } from 'react'
import React from 'react'
import { Box, AppBar, Toolbar, Typography, IconButton, Menu, MenuItem, Container } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import AttendanceTable from './components/AttendanceTable.js'

function App() {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const menuItems = [
    { label: 'Home', value: 'home' },
    { label: 'Employee Management', value: 'employee' },
    { label: 'Attendance management', value: 'attendance' },
    { label: 'company management', value: 'company' },
    { label: 'App Paid Organizations', value: 'organizations' },
    { label: 'App Users', value: 'users' },
    { label: 'App Settings', value: 'settings' },
    { label: 'Password Change', value: 'password' },
    { label: 'Logout', value: 'logout' },
  ]

  return React.createElement(
    Box,
    { sx: { display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f5f5f5' } },
    // Top Navigation Bar
    React.createElement(
      AppBar,
      { position: 'static', sx: { bgcolor: '#0277BD', boxShadow: 'none' } },
      React.createElement(
        Toolbar,
        { sx: { display: 'flex', justifyContent: 'space-between', px: 2 } },
        React.createElement(
          Typography,
          {
            variant: 'h6',
            sx: {
              fontWeight: 600,
              fontSize: '18px',
              color: 'white',
              fontFamily: "'Noto Sans JP', 'Yu Gothic', 'Meiryo', sans-serif",
            },
          },
          'Clock-in Management System'
        ),
        React.createElement(
          IconButton,
          {
            edge: 'end',
            color: 'inherit',
            'aria-label': 'menu',
            onClick: handleMenuOpen,
            sx: { ml: 2 },
          },
          React.createElement(MenuIcon)
        ),
        React.createElement(
          Menu,
          {
            id: 'basic-menu',
            anchorEl: anchorEl,
            open: open,
            onClose: handleMenuClose,
            anchorOrigin: { vertical: 'top', horizontal: 'right' },
            transformOrigin: { vertical: 'top', horizontal: 'right' },
            PaperProps: {
              sx: { width: '240px', mt: 1, boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)' },
            },
          },
          menuItems.map((item) =>
            React.createElement(MenuItem, { key: item.value, onClick: handleMenuClose }, item.label)
          )
        )
      )
    ),
    // Breadcrumb
    React.createElement(
      Box,
      { sx: { bgcolor: '#666', color: 'white', px: 2, py: 1.5 } },
      React.createElement(
        Typography,
        {
          variant: 'body2',
          sx: { fontFamily: "'Noto Sans JP', 'Yu Gothic', 'Meiryo', sans-serif", fontSize: '16px' },
        },
        'Attendance Management > List of Working Hours'
      )
    ),
    // Main Content
    React.createElement(
      Box,
      { sx: { flex: 1, bgcolor: '#f5f5f5', p: 0, overflow: 'hidden' } },
      React.createElement(AttendanceTable)
    ),
    // Footer
    React.createElement(
      Box,
      { sx: { bgcolor: '#b0bec5', color: 'white', textAlign: 'center', py: 1.5 } },
      React.createElement(
        Typography,
        { variant: 'body2' },
        'Copyright © NAYUTA Corporation. All Rights Reserved.'
      )
    )
  )
}

export default App
