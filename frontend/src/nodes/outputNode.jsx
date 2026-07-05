import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Upload } from 'lucide-react';

const INPUTS = [{ id: 'value', label: 'Value' }];

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [type, setType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      icon={Upload}
      accentColor="#34d399"
      accentRgb="52,211,153"
      inputs={INPUTS}
    >
      <div className="node-field">
        <label className="node-field-label">Name</label>
        <input className="node-input" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="node-field">
        <label className="node-field-label">Type</label>
        <select className="node-select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
