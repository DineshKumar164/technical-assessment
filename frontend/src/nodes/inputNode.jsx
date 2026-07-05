import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import { Download } from 'lucide-react';

const OUTPUTS = [{ id: 'value', label: 'Value' }];

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [type, setType] = useState(data?.inputType || 'Text');
  const updateField = useStore((s) => s.updateNodeField);

  const handleName = (e) => {
    setName(e.target.value);
    updateField(id, 'inputName', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Input"
      icon={Download}
      accentColor="#818cf8"
      accentRgb="129,140,248"
      outputs={OUTPUTS}
    >
      <div className="node-field">
        <label className="node-field-label">Name</label>
        <input className="node-input" value={name} onChange={handleName} />
      </div>
      <div className="node-field">
        <label className="node-field-label">Type</label>
        <select className="node-select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
          <option value="JSON">JSON</option>
        </select>
      </div>
    </BaseNode>
  );
};
