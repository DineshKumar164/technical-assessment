import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Filter } from 'lucide-react';

const INPUTS = [{ id: 'data', label: 'Data' }];
const OUTPUTS = [
  { id: 'pass', label: 'Pass', style: { top: '35%' } },
  { id: 'fail', label: 'Fail', style: { top: '65%' } },
];

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'value > 0');
  const [field, setField] = useState(data?.field || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon={Filter}
      accentColor="#f87171"
      accentRgb="248,113,113"
      inputs={INPUTS}
      outputs={OUTPUTS}
    >
      <div className="node-field">
        <label className="node-field-label">Field (optional)</label>
        <input
          className="node-input"
          placeholder="e.g. score"
          value={field}
          onChange={(e) => setField(e.target.value)}
        />
      </div>
      <div className="node-field">
        <label className="node-field-label">Condition</label>
        <input
          className="node-input"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};
