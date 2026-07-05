import { BaseNode } from './BaseNode';
import { Brain } from 'lucide-react';

const INPUTS = [
  { id: 'system', label: 'System Prompt', style: { top: '33%' } },
  { id: 'prompt', label: 'User Prompt', style: { top: '67%' } },
];
const OUTPUTS = [{ id: 'response', label: 'Response' }];

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon={Brain}
      accentColor="#fbbf24"
      accentRgb="251,191,36"
      inputs={INPUTS}
      outputs={OUTPUTS}
    >
      <p style={{ margin: 0, fontSize: 11, color: '#9ca3af', lineHeight: 1.5 }}>
        Accepts a system prompt and user prompt, returns the model response.
      </p>
      <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
        <span style={{
          fontSize: 10, padding: '2px 6px', borderRadius: 6,
          background: 'rgba(251,191,36,0.12)', color: '#fbbf24', fontWeight: 600,
          fontFamily: "'JetBrains Mono', monospace"
        }}>
          GPT-4o
        </span>
      </div>
    </BaseNode>
  );
};
