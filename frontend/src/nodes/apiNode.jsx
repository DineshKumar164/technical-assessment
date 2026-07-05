import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Globe } from 'lucide-react';

const INPUTS = [{ id: 'body', label: 'Request Body' }];
const OUTPUTS = [
  { id: 'response', label: 'Response', style: { top: '35%' } },
  { id: 'error', label: 'Error', style: { top: '65%' } },
];

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/v1');
  const [method, setMethod] = useState(data?.method || 'POST');

  return (
    <BaseNode
      id={id}
      title="API Call"
      icon={Globe}
      accentColor="#fb923c"
      accentRgb="251,146,60"
      inputs={INPUTS}
      outputs={OUTPUTS}
      style={{ minWidth: 240 }}
    >
      <div style={{ display: 'flex', gap: 6 }}>
        <div className="node-field" style={{ flex: '0 0 auto' }}>
          <label className="node-field-label">Method</label>
          <select className="node-select" value={method} onChange={(e) => setMethod(e.target.value)} style={{ width: 72 }}>
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
        </div>
        <div className="node-field" style={{ flex: 1 }}>
          <label className="node-field-label">URL</label>
          <input
            className="node-input"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}
          />
        </div>
      </div>
    </BaseNode>
  );
};
