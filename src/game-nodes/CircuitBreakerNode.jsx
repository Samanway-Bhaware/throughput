import { Handle, Position } from 'reactflow';
import { ShieldOff } from 'lucide-react';

export default function CircuitBreakerNode({ data }) {
  const status = data.status || 'healthy';
  const cbState = data.cbState || 'CLOSED';
  const failureCount = data.failureCount || 0;

  const stateColor = cbState === 'OPEN'
    ? 'var(--color-critical)'
    : cbState === 'HALF-OPEN'
    ? 'var(--color-warning)'
    : 'var(--color-healthy)';

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-circuitbreaker)', position: 'relative' }}>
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
        <ShieldOff size={18} style={{ color: 'var(--node-circuitbreaker)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Circuit Breaker
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label || 'Circuit Breaker'}
          </div>
          {status === 'dead' ? (
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-critical)', marginTop: 4 }}>OFFLINE</div>
          ) : (
            <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", marginTop: 3 }}>
              <span style={{ color: stateColor, fontWeight: 700 }}>{cbState}</span>
              <span style={{ color: 'var(--text-secondary)', opacity: 0.6 }}> · {failureCount} fail{failureCount !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
