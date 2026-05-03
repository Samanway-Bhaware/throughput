import { Handle, Position } from 'reactflow';
import { TrendingUp } from 'lucide-react';

export default function AutoScalerNode({ data }) {
  const status = data.status || 'healthy';
  const instanceCount = data.instanceCount || 0;
  const scaleUpThreshold = data.scaleUpThreshold || 80;
  const scaleDownThreshold = data.scaleDownThreshold || 30;

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-autoscaler)', position: 'relative' }}>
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
        <TrendingUp size={18} style={{ color: 'var(--node-autoscaler)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Auto-Scaler
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label || 'Auto Scaler'}
          </div>
          {status === 'dead' ? (
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-critical)', marginTop: 4 }}>OFFLINE</div>
          ) : (
            <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: 'var(--text-secondary)', marginTop: 3 }}>
              <span style={{ color: 'var(--node-autoscaler)', fontWeight: 700 }}>{instanceCount}</span>
              <span style={{ opacity: 0.6 }}> inst · ↑{scaleUpThreshold}% ↓{scaleDownThreshold}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
