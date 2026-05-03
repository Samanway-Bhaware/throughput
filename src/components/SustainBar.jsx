import { useEffect, useRef } from 'react';
import useGameStore from '../store/useGameStore';
import { LEVEL_CONFIGS } from '../engine/LevelConfigs';


export default function SustainBar() {
  const { sustainedTicks, level, gameStatus } = useGameStore();
  const prevTicks = useRef(0);

  useEffect(() => {
    if (sustainedTicks > prevTicks.current && sustainedTicks > 0) {
      // playTick();
    }
    prevTicks.current = sustainedTicks;
  }, [sustainedTicks]);
  const config = LEVEL_CONFIGS[level];

  if (gameStatus !== 'playing') return null;
  if (sustainedTicks === 0) return null;

  const requiredTicks = config.sustainSeconds * 2;
  const percent = Math.min((sustainedTicks / requiredTicks) * 100, 100);

  return (
    <div style={{
      position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
      zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
      background: 'rgba(12, 12, 22, 0.88)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      border: '1px solid var(--border-primary)',
      borderRadius: 8,
      padding: '8px 16px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 9, fontWeight: 700, color: 'var(--color-healthy)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
          Sustaining
        </span>
        <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: 'var(--color-healthy)' }}>
          {Math.round(percent)}%
        </span>
        <span style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace" }}>
          {(sustainedTicks / 2).toFixed(1)}s / {config.sustainSeconds}s
        </span>
      </div>
      <div style={{
        width: 240, height: 2, background: 'var(--bg-tertiary)', borderRadius: 1, overflow: 'hidden',
      }}>
        <div style={{
          height: '100%', width: `${percent}%`,
          background: 'var(--color-healthy)',
          borderRadius: 1,
          transition: 'width 500ms ease',
          boxShadow: '0 0 6px var(--color-healthy-glow)',
        }} />
      </div>
    </div>
  );
}
