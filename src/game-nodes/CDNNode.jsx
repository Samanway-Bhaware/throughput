import { Handle, Position } from 'reactflow';
import { Globe } from 'lucide-react';

export default function CDNNode({ data }) {
  const status = data.status || 'healthy';

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-cdn)' }}>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Globe size={18} style={{ color: 'var(--node-cdn)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            CDN
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label}
          </div>
          <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", marginTop: 3 }}>
            <span style={{ color: 'var(--node-cdn)', fontWeight: 700 }}>{data.rps?.toLocaleString() || 0}</span>
            <span style={{ color: 'var(--text-secondary)', opacity: 0.6 }}> rps · {Math.round((data.cacheRate || 0) * 100)}% cached</span>
          </div>
        </div>
      </div>
    </div>
  );
}
