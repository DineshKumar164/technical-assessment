import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { GitMerge } from 'lucide-react';

const INPUTS = [
  { id: 'a', label: 'Stream A', style: { top: '35%' } },
  { id: 'b', label: 'Stream B', style: { top: '65%' } },
];
const OUTPUTS = [{ id: 'merged', label: 'Merged' }];

export const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');

  return (
    <BaseNode
      id={id}
      title="Merge"
      icon={GitMerge}
      accentColor="#a78bfa"
      accentRgb="167,139,250"
      inputs={INPUTS}
      outputs={OUTPUTS}
    >
      <div className="node-field">
        <label className="node-field-label">Strategy</label>
        <select className="node-select" value={strategy} onChange={(e) => setStrategy(e.target.value)}>
          <option value="concat">Concatenate</option>
          <option value="zip">Zip</option>
          <option value="join">Join (newline)</option>
          <option value="json">Merge JSON</option>
        </select>
      </div>
    </BaseNode>
  );
};
