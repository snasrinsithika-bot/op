export function Breadcrumb({ items }) {
  return (
    <div style={styles.container}>
      <nav style={styles.nav} aria-label="パンくずリスト">
        {items.map((label, index) => (
          <span key={label} style={styles.segment}>
            {index > 0 && <span style={styles.separator}>&gt;</span>}
            <span aria-current={index === items.length - 1 ? 'page' : undefined}>
              {label}
            </span>
          </span>
        ))}
      </nav>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: '#78909C',
    height: 52,
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    fontFamily: "'Noto Sans JP', 'Yu Gothic', Meiryo, sans-serif",
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 500,
  },
  segment: {
    display: 'flex',
    alignItems: 'center',
  },
  separator: {
    margin: '0 8px',
    opacity: 0.85,
  },
};
