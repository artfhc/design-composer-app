// InputBar — Holdings Search / Filter Bar
// Maps to "input bar/composer" role. Search + sort chips for the Holdings screen.
const InputBarStyles = {
  wrapper: { padding: '12px 16px 0', display: 'flex', flexDirection: 'column', gap: '8px', background: 'var(--color-bg)' },
  searchRow: { display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--color-surface-variant)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '10px 14px' },
  searchIcon: { color: 'var(--color-on-surface-muted)', width: '16px', height: '16px', flexShrink: 0 },
  searchInput: { flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--color-on-bg)', '::placeholder': { color: 'var(--color-on-surface-muted)' } },
  chipsRow: { display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' },
  chip: (active) => ({ flexShrink: 0, padding: '6px 14px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: active ? 600 : 400, background: active ? 'var(--color-primary)' : 'transparent', color: active ? 'var(--color-bg)' : 'var(--color-on-surface-muted)' }),
};

function InputBar({ searchValue, onSearchChange, sortBy, onSortChange }) {
  const sorts = ['Allocation', 'Value', 'Name', 'Today'];

  return (
    <div style={InputBarStyles.wrapper}>
      <div style={InputBarStyles.searchRow}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={InputBarStyles.searchIcon}>
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <input
          style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--color-on-bg)' }}
          placeholder="Search by ticker or name..."
          value={searchValue || ''}
          onChange={e => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>
      <div style={InputBarStyles.chipsRow}>
        {sorts.map(s => (
          <button key={s} style={InputBarStyles.chip(sortBy === s)} onClick={() => onSortChange && onSortChange(s)}>
            {sortBy === s ? `${s} ↓` : s}
          </button>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { InputBar });
