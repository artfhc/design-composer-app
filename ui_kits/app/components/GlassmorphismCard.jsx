// GlassmorphismCard — Source: GlassmorphismCard.kt
// containerColor = Midnight800@60%, border = White10, radius = 12px, elevation = 0
const GlassmorphismCardStyles = {
  card: {
    background: 'var(--card-bg)',
    border: '1px solid var(--color-border)',
    borderRadius: '12px',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
  }
};

function GlassmorphismCard({ children, style }) {
  return (
    <div style={{ ...GlassmorphismCardStyles.card, ...style }}>
      {children}
    </div>
  );
}

Object.assign(window, { GlassmorphismCard });
