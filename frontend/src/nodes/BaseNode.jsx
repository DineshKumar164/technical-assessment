import { Handle, Position } from 'reactflow';
import { X } from 'lucide-react';
import { useStore } from '../store';
import { SpotlightCard } from '../SpotlightCard';

// Handle id convention: `${nodeId}-${handle.id}` so handles are globally unique.
// ReactFlow requires unique handle IDs across the whole graph, not just per-node.

export const BaseNode = ({
  id,
  title,
  icon: Icon,
  accentColor,
  accentRgb,
  inputs = [],
  outputs = [],
  children,
  style = {},
}) => {
  const deleteNode = useStore((s) => s.deleteNode);

  return (
    <SpotlightCard
      accentColor={accentColor}
      accentRgb={accentRgb}
      className="base-node"
      style={style}
    >
      <div className="base-node-header">
        <span className="node-header-icon" style={{ color: accentColor }}>
          {Icon && <Icon />}
        </span>
        <span className="node-header-title">{title}</span>
        <button
          className="node-delete-btn"
          onClick={(e) => { e.stopPropagation(); deleteNode(id); }}
          title="Delete node"
        >
          <X />
        </button>
      </div>

      {inputs.map((h) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={`${id}-${h.id}`}
          style={{ borderColor: accentColor, boxShadow: `0 0 5px ${accentColor}`, background: '#0a0e17', ...h.style }}
          title={h.label}
        />
      ))}

      {outputs.map((h) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={`${id}-${h.id}`}
          style={{ borderColor: accentColor, boxShadow: `0 0 5px ${accentColor}`, background: '#0a0e17', ...h.style }}
          title={h.label}
        />
      ))}

      <div className="base-node-body nodrag">
        {children}
      </div>
    </SpotlightCard>
  );
};
