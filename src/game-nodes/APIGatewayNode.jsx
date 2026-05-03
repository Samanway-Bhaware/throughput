import { Handle, Position } from 'reactflow';
import { Shield } from 'lucide-react';

export default function APIGatewayNode({ data }) {
  const status = data.status || 'healthy';
  const rps = data.rps || 0;
  const blocked = data.blocked || 0;
  const total = rps + blocked;
  const blockPercent = total > 0 ? Math.min((blocked / total) * 100, 100) : 0;
  const barColor = status === 'dead'
    ? 'var(--color-critical)'
    : blockPercent > 50 ? 'var(--color-critical)'
    : blockPercent > 25 ? 'var(--color-warning)'
    : 'var(--node-apigateway)';

  return (
    <div className={`game-node ${status}`} style={{ borderLeftColor: 'var(--node-apigateway)', position: 'relative' }}>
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
        <Shield size={18} style={{ color: 'var(--node-apigateway)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 2 }}>
            Gateway
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {data.label || 'API Gateway'}
          </div>
          {status === 'dead' ? (
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-critical)', marginTop: 4 }}>OFFLINE</div>
          ) : (
            <>
              <div className="load-bar">
                <div className="load-bar-fill" style={{ width: `${blockPercent}%`, background: barColor }} />
              </div>
              <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", marginTop: 3 }}>
                <span style={{ color: 'var(--node-apigateway)', fontWeight: 700 }}>{rps.toLocaleString()}</span>
                <span style={{ color: 'var(--text-secondary)', opacity: 0.6 }}> rps · </span>
                <span style={{ color: barColor, fontWeight: 700 }}>{blocked.toLocaleString()}</span>
                <span style={{ color: 'var(--text-secondary)', opacity: 0.6 }}> blocked</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
