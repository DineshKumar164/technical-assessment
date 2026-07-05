import { useState, useEffect, useRef, useMemo } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';
import { FileText } from 'lucide-react';

// Only match valid JS identifiers inside {{ }} — things like {{1name}} or {{my-var}}
// are intentionally excluded because they can't map to a valid Python/JS variable name
// and would confuse the backend parser.
const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const seen = new Set();
  const vars = [];
  let match;
  VAR_REGEX.lastIndex = 0;
  while ((match = VAR_REGEX.exec(text)) !== null) {
    if (!seen.has(match[1])) {
      seen.add(match[1]);
      vars.push(match[1]);
    }
  }
  return vars;
}

const OUTPUTS = [{ id: 'output', label: 'Output' }];

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  const { edges, onEdgesChange } = useStore((s) => ({
    edges: s.edges,
    onEdgesChange: s.onEdgesChange,
  }));

  const variables = useMemo(() => extractVariables(text), [text]);

  // Clean up orphan edges when a variable is deleted from the text.
  // Without this, edges connected to removed handles stay in the store
  // and get serialized on submit — the backend would receive phantom connections.
  useEffect(() => {
    const validHandleIds = new Set(variables.map((v) => `${id}-${v}`));
    const orphans = edges
      .filter((e) => e.target === id && e.targetHandle && !validHandleIds.has(e.targetHandle))
      .map((e) => ({ id: e.id, type: 'remove' }));

    if (orphans.length > 0) onEdgesChange(orphans);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variables]);

  const handleChange = (e) => {
    const val = e.target.value;
    setText(val);
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = ta.scrollHeight + 'px';
    }
  };

  // Space handles evenly by treating each variable as a fraction of the full height.
  // e.g. 2 vars → 33% and 67%, 3 vars → 25%, 50%, 75%
  const inputHandles = variables.map((v, i) => ({
    id: v,
    label: `{{${v}}}`,
    style: { top: `${((i + 1) / (variables.length + 1)) * 100}%` },
  }));

  return (
    <>
      <BaseNode
        id={id}
        title="Text"
        icon={FileText}
        accentColor="#60a5fa"
        accentRgb="96,165,250"
        inputs={inputHandles}
        outputs={OUTPUTS}
        style={{ width: 280 }}
      >
        <div className="node-field">
          <label className="node-field-label">Content</label>
          <textarea
            ref={textareaRef}
            className="node-textarea"
            value={text}
            onChange={handleChange}
            rows={2}
          />
        </div>
        {variables.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {variables.map((v) => (
              <span
                key={v}
                style={{
                  fontSize: 10,
                  padding: '2px 6px',
                  borderRadius: 6,
                  background: 'rgba(96,165,250,0.12)',
                  color: '#60a5fa',
                  fontWeight: 600,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        )}
      </BaseNode>
    </>
  );
};
