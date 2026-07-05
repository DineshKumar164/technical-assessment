// draggableNode.js

export const DraggableNode = ({ type, label, icon: Icon, color }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="draggable-node"
      draggable
      onDragStart={onDragStart}
    >
      <span
        style={{
          display: 'inline-block',
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: color,
          marginRight: 6,
          flexShrink: 0
        }}
      />
      {Icon && (
        <span className="node-icon" style={{ marginRight: 4, display: 'inline-flex', alignItems: 'center' }}>
          <Icon size={12} strokeWidth={2} />
        </span>
      )}
      <span>{label}</span>
    </div>
  );
};