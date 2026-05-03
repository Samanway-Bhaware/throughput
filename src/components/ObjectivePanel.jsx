import { useState } from 'react';
import { Target, ChevronDown, ChevronUp, Check } from 'lucide-react';
import useGameStore from '../store/useGameStore';
import { LEVEL_CONFIGS } from '../engine/LevelConfigs';
import { LEVEL_OBJECTIVES } from '../engine/ObjectiveChecklist';

export default function ObjectivePanel() {
  const [expanded, setExpanded] = useState(true);
  const { level, gameStatus, metrics, rps, sandboxMode } = useGameStore();

  if (gameStatus !== 'playing') return null;
  if (sandboxMode) return null;

  const config = LEVEL_CONFIGS[level];
  if (!config) return null;
  const objectives = LEVEL_OBJECTIVES[level] || [];
  const enrichedMetrics = { ...metrics, rps };
  const completedCount = objectives.filter(o => o.check(enrichedMetrics)).length;

  return (
    <div
      data-tour="objective-panel"
      className="animate-slide-up"
      style={{
        position: 'absolute',
        bottom: 16,
        right: 16,
        zIndex: 15,
        width: 256,
        background: 'rgba(12, 12, 22, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid var(--border-primary)',
        borderRadius: 10,
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      }}
    >
      {/* Header */}
      <div
        onClick={() => setExpanded(e => !e)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          padding: '9px 12px',
          cursor: 'pointer',
          userSelect: 'none',
          borderBottom: '1px solid var(--border-primary)',
        }}
      >
        <Target size={11} style={{ color: 'var(--text-accent)' }} />
        <span style={{ flex: 1, fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.14em' }}>
          Objective
        </span>
        <span style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: completedCount === objectives.length ? 'var(--color-healthy)' : 'var(--text-accent)' }}>
          {completedCount}/{objectives.length}
        </span>
        {expanded ? <ChevronDown size={11} style={{ color: 'var(--text-muted)' }} /> : <ChevronUp size={11} style={{ color: 'var(--text-muted)' }} />}
      </div>

      {/* Compact objective line */}
      <div style={{ padding: '8px 12px', borderBottom: expanded ? '1px solid var(--border-primary)' : 'none' }}>
        <p style={{ margin: 0, fontSize: 11, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.4 }}>
          {config.narrative.objective}
        </p>
      </div>

      {/* Expandable checklist + hint */}
      <div style={{
        maxHeight: expanded ? 300 : 0,
        overflow: 'hidden',
        transition: 'max-height 300ms ease',
      }}>
        <div style={{ padding: '10px 12px' }}>
          <p style={{ margin: '0 0 10px', fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.5, fontStyle: 'italic' }}>
            {config.narrative.hint}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {objectives.map((obj, i) => {
              const met = obj.check(enrichedMetrics);
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 14, height: 14, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                    background: met ? 'var(--color-healthy)' : 'transparent',
                    border: met ? 'none' : '1px solid var(--border-primary)',
                    transition: 'all 300ms',
                  }}>
                    {met && <Check size={9} style={{ color: 'white' }} />}
                  </div>
                  <span style={{
                    fontSize: 11,
                    color: met ? 'var(--color-healthy)' : 'var(--text-secondary)',
                    textDecoration: met ? 'line-through' : 'none',
                    transition: 'color 300ms',
                    opacity: met ? 0.7 : 1,
                  }}>
                    {obj.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
