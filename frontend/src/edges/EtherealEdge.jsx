import { getBezierPath } from 'reactflow';
import { useStore } from '../store';

const NODE_COLORS = {
  customInput: '#818cf8', llm: '#fbbf24', customOutput: '#34d399',
  text: '#60a5fa', filter: '#f87171', merge: '#a78bfa',
  transform: '#22d3ee', api: '#fb923c', note: '#facc15',
};

export const EtherealEdge = ({
  id,
  sourceX, sourceY,
  targetX, targetY,
  sourcePosition, targetPosition,
  source,
  target,
  selected,
}) => {
  const sourceNode = useStore((s) => s.nodes.find((n) => n.id === source));
  const targetNode = useStore((s) => s.nodes.find((n) => n.id === target));

  const sourceColor = NODE_COLORS[sourceNode?.type] || '#818cf8';
  const targetColor = NODE_COLORS[targetNode?.type] || '#818cf8';

  const [edgePath] = getBezierPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition });

  const dx = targetX - sourceX;
  const dy = targetY - sourceY;
  const len = Math.sqrt(dx * dx + dy * dy);

  // Keep orb speed roughly constant regardless of edge length
  const durStr = `${Math.max(1.5, len / 200).toFixed(1)}s`;

  // SVG filter/gradient IDs must be unique per edge. The replace() strips characters
  // that would break SVG id syntax (ReactFlow edge ids can contain special chars).
  const gradId = `edge-grad-${id}`.replace(/[^a-zA-Z0-9-]/g, '-');
  const blurLargeId = `blur-lg-${id}`.replace(/[^a-zA-Z0-9-]/g, '-');
  const blurSmallId = `blur-sm-${id}`.replace(/[^a-zA-Z0-9-]/g, '-');

  return (
    <>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor={sourceColor} stopOpacity="0.8" />
          <stop offset="50%"  stopColor="#ffffff"     stopOpacity="0.9" />
          <stop offset="100%" stopColor={targetColor} stopOpacity="0.8" />
        </linearGradient>

        {/* Oversized filter region prevents clipping at the SVG bounding box edges */}
        <filter id={blurLargeId} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id={blurSmallId} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Ambient glow layer */}
      <path
        d={edgePath}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth={selected ? 10 : 6}
        strokeOpacity={0.4}
        strokeLinecap="round"
        filter={`url(#${blurSmallId})`}
        style={{ transition: 'stroke-width 0.3s ease' }}
      />

      {/* Core line */}
      <path
        d={edgePath}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth={selected ? 2.5 : 1.5}
        strokeOpacity={0.9}
        strokeLinecap="round"
      />

      {len > 20 && (
        <g>
          <animateMotion dur={durStr} repeatCount="indefinite" path={edgePath} />
          <animate
            attributeName="opacity"
            values="0; 1; 1; 0"
            keyTimes="0; 0.15; 0.85; 1"
            dur={durStr}
            repeatCount="indefinite"
          />
          <circle r={12} fill="#ffffff" filter={`url(#${blurLargeId})`} opacity={0.5} pointerEvents="none" />
          <circle r={5}  fill="#ffffff" filter={`url(#${blurSmallId})`} opacity={0.8} pointerEvents="none" />
          <circle r={2.5} fill="#ffffff" pointerEvents="none" />
        </g>
      )}
    </>
  );
};
