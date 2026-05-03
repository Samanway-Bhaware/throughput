import { Handle, Position } from 'reactflow';
import { Zap } from 'lucide-react';

export default function CacheNode({ data }) {
  const status = data.status || 'healthy';
  const hitRate = data.hitRate || 0;
  const hitRatePercent = Math.round(hitRate * 100);
  const barColor = hitRatePercent > 60 ? 'var(--color-healthy)' : hitRatePercent > 30 ? 'var(--color-warning)' : 'var(--color-info)';

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-cache)' }}>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Zap size={18} style={{ color: 'var(--node-cache)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Cache
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label}
          </div>
          <div className="load-bar">
            <div className="load-bar-fill" style={{ width: `${hitRatePercent}%`, background: barColor }} />
          </div>
          <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", marginTop: 3 }}>
            <span style={{ color: barColor, fontWeight: 700 }}>{hitRatePercent}%</span>
            <span style={{ color: 'var(--text-secondary)', opacity: 0.6 }}> hit · {data.rps?.toLocaleString() || 0} rps</span>
          </div>
        </div>
      </div>
    </div>
  );
}
