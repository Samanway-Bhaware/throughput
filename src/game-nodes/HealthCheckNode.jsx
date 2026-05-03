import { Handle, Position } from 'reactflow';
import { HeartPulse } from 'lucide-react';

export default function HealthCheckNode({ data }) {
  const status = data.status || 'healthy';

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-healthcheck)' }}>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <HeartPulse size={18} style={{ color: 'var(--node-healthcheck)', flexShrink: 0 }} className="animate-pulse-glow" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Health Check
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label}
          </div>
          <div style={{ fontSize: 10, color: 'var(--color-healthy)', fontWeight: 600, marginTop: 3 }}>
            Monitoring
          </div>
        </div>
      </div>
    </div>
  );
}
