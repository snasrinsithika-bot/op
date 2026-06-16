import { useState, useRef, useEffect } from 'react';
import { Menu } from '@mui/icons-material';

const NAV_ITEMS = [
  'ホーム',
  '社員管理',
  '勤怠管理',
  '会社管理',
  '有料組織管理',
  'アプリユーザー管理',
  'アプリ設定',
  'パスワード変更',
  'ログアウト',
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, [menuOpen]);

  return (
    <header style={styles.header}>
      <span style={styles.title}>打刻管理システム</span>

      <div ref={menuRef} style={{ position: 'relative' }}>
        <button
          onClick={() => setMenuOpen(v => !v)}
          style={styles.menuButton}
          aria-label="ナビゲーションメニューを開く"
          aria-expanded={menuOpen}
        >
          <Menu style={{ fontSize: 24 }} />
        </button>

        {menuOpen && (
          <nav style={styles.dropdown} role="menu">
            {NAV_ITEMS.map((label, index) => (
              <button
                key={label}
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                style={{
                  ...styles.dropdownItem,
                  borderBottom: index < NAV_ITEMS.length - 1 ? '1px solid #F0F0F0' : 'none',
                  color: label === 'ログアウト' ? '#D32F2F' : '#333',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F5F5F5')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                {label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#1976D2',
    height: 56,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 16px',
    position: 'relative',
    zIndex: 50,
    fontFamily: "'Noto Sans JP', 'Yu Gothic', Meiryo, sans-serif",
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 700,
    letterSpacing: 0.5,
  },
  menuButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    padding: 8,
    borderRadius: 4,
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    zIndex: 200,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
    minWidth: 240,
    overflow: 'hidden',
  },
  dropdownItem: {
    display: 'block',
    width: '100%',
    textAlign: 'left',
    padding: '12px 20px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: 14,
    fontFamily: "'Noto Sans JP', 'Yu Gothic', Meiryo, sans-serif",
  },
};
