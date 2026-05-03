import { Handle, Position } from 'reactflow';
import { Layers } from 'lucide-react';

export default function MessageQueueNode({ data }) {
  const status = data.status || 'healthy';
  const depth = data.depth || 0;
  const maxDepth = data.maxDepth || 1;
  const depthPercent = Math.min((depth / maxDepth) * 100, 100);
  const barColor = status === 'dead'
    ? 'var(--color-critical)'
    : depthPercent > 90 ? 'var(--color-critical)'
    : depthPercent > 70 ? 'var(--color-warning)'
    : 'var(--node-messagequeue)';

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-messagequeue)', position: 'relative' }}>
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
        <Layers size={18} style={{ color: 'var(--node-messagequeue)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Queue
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label || 'Message Queue'}
          </div>
          {status === 'dead' ? (
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-critical)', marginTop: 4 }}>OFFLINE</div>
          ) : (
            <>
              <div className="load-bar">
                <div className="load-bar-fill" style={{ width: `${depthPercent}%`, background: barColor }} />
              </div>
              <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", marginTop: 3 }}>
                <span style={{ color: barColor, fontWeight: 700 }}>{depth.toLocaleString()}</span>
                <span style={{ color: 'var(--text-secondary)', opacity: 0.6 }}> / {maxDepth.toLocaleString()} · {(data.drainRate || 0).toLocaleString()}/s</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
