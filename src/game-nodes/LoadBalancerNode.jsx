import { Handle, Position } from 'reactflow';
import { Split } from 'lucide-react';

export default function LoadBalancerNode({ data }) {
  const status = data.status || 'healthy';

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-loadbalancer)' }}>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Split size={18} style={{ color: 'var(--node-loadbalancer)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Load Balancer
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label}
          </div>
          <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: 'var(--node-loadbalancer)', marginTop: 3, fontWeight: 700 }}>
            {data.rps?.toLocaleString() || 0} <span style={{ opacity: 0.5, fontWeight: 400 }}>rps · {data.algorithm || 'round-robin'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
