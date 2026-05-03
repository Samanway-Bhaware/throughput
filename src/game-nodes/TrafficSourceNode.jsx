import { Handle, Position } from 'reactflow';
import { Radio } from 'lucide-react';

export default function TrafficSourceNode({ data }) {
  return (
    <div className="game-node healthy" style={{ borderLeftColor: 'var(--node-traffic)' }}>
      <Handle type="source" position={Position.Right} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Radio size={18} style={{ color: 'var(--node-traffic)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Traffic Source{data.region && data.region !== 'default' ? ` · ${data.region.replace('region-', '').toUpperCase()}` : ''}
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', fontFamily: "'JetBrains Mono', monospace" }}>
            {data.label}
          </div>
          <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: 'var(--node-traffic)', marginTop: 3, fontWeight: 700 }}>
            {data.rps?.toLocaleString() || 0} <span style={{ opacity: 0.5, fontWeight: 400 }}>rps</span>
          </div>
        </div>
      </div>
    </div>
  );
}
