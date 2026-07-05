import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { StickyNote } from 'lucide-react';

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || 'Add a note...');

  return (
    <BaseNode
      id={id}
      title="Note"
      icon={StickyNote}
      accentColor="#facc15"
      accentRgb="250,204,21"
      inputs={[]}
      outputs={[]}
    >
      <textarea
        className="node-textarea note-node-body"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        style={{ width: '100%', minHeight: 60, resize: 'none' }}
      />
    </BaseNode>
  );
};
