import { Handle, Position } from 'reactflow';
import { Cog } from 'lucide-react';

export default function WorkerNode({ data }) {
  const load = data.capacity > 0 ? data.rps / data.capacity : 0;
  const status = data.status || 'healthy';
  const loadPercent = Math.min(load * 100, 100);
  const barColor = status === 'dead'
    ? 'var(--color-critical)'
    : load > 0.9 ? 'var(--color-critical)'
    : load > 0.7 ? 'var(--color-warning)'
    : 'var(--node-worker)';

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-worker)', position: 'relative' }}>
      {status === 'critical' && (
        <div className="fire-particles">
          <div className="fire-particle" style={{ left: '10%' }} />
          <div className="fire-particle" style={{ left: '30%' }} />
          <div className="fire-particle" style={{ left: '60%' }} />
          <div className="fire-particle" style={{ left: '80%' }} />
        </div>
      )}
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Cog size={18} style={{ color: 'var(--node-worker)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Worker
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label || 'Worker'}
          </div>
          {status === 'dead' ? (
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-critical)', marginTop: 4 }}>OFFLINE</div>
          ) : (
            <>
              <div className="load-bar">
                <div className="load-bar-fill" style={{ width: `${loadPercent}%`, background: barColor }} />
              </div>
              <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", marginTop: 3 }}>
                <span style={{ color: barColor, fontWeight: 700 }}>{data.rps?.toLocaleString() || 0}</span>
                <span style={{ color: 'var(--text-secondary)', opacity: 0.6 }}> / {data.capacity?.toLocaleString()} jobs/s</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
