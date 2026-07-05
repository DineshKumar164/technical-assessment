import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Binary } from 'lucide-react';

const INPUTS = [{ id: 'input', label: 'Input' }];
const OUTPUTS = [{ id: 'output', label: 'Output' }];

export const TransformNode = ({ id, data }) => {
  const [expr, setExpr] = useState(data?.expression || 'value.trim().toUpperCase()');
  const [label, setLabel] = useState(data?.label || '');

  return (
    <BaseNode
      id={id}
      title="Transform"
      icon={Binary}
      accentColor="#22d3ee"
      accentRgb="34,211,238"
      inputs={INPUTS}
      outputs={OUTPUTS}
    >
      <div className="node-field">
        <label className="node-field-label">Label (optional)</label>
        <input className="node-input" placeholder="e.g. Normalize" value={label} onChange={(e) => setLabel(e.target.value)} />
      </div>
      <div className="node-field">
        <label className="node-field-label">Expression</label>
        <input
          className="node-input"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};
