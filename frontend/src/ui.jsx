import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { FilterNode } from './nodes/filterNode';
import { MergeNode } from './nodes/mergeNode';
import { TransformNode } from './nodes/transformNode';
import { APINode } from './nodes/apiNode';
import { NoteNode } from './nodes/noteNode';
import { EtherealEdge } from './edges/EtherealEdge';
import { ProximityDotBackground } from './ProximityDotBackground';

import 'reactflow/dist/style.css';

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  filter: FilterNode,
  merge: MergeNode,
  transform: TransformNode,
  api: APINode,
  note: NoteNode,
};

const edgeTypes = { ethereal: EtherealEdge };
const snapGrid = [16, 16];
const proOptions = { hideAttribution: true };

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  onEdgeUpdate: state.onEdgeUpdate,
  removeEdge: state.removeEdge,
});

export const PipelineUI = () => {
  const wrapperRef = useRef(null);
  const edgeUpdateSuccessful = useRef(true);
  const [rfInstance, setRfInstance] = useState(null);
  const {
    nodes, edges, getNodeID, addNode,
    onNodesChange, onEdgesChange, onConnect,
    onEdgeUpdate, removeEdge,
  } = useStore(selector, shallow);

  // Edge drag-to-disconnect: ReactFlow fires onEdgeUpdateStart before the drag,
  // then onEdgeUpdateEnd after. If the user drops onto empty space, onEdgeUpdate
  // never fires, so we use the ref as a success flag.
  const onEdgeUpdateStart = useCallback(() => {
    edgeUpdateSuccessful.current = false;
  }, []);

  const handleEdgeUpdate = useCallback((oldEdge, newConnection) => {
    edgeUpdateSuccessful.current = true;
    onEdgeUpdate(oldEdge, newConnection);
  }, [onEdgeUpdate]);

  const onEdgeUpdateEnd = useCallback((_, edge) => {
    if (!edgeUpdateSuccessful.current) removeEdge(edge.id);
    edgeUpdateSuccessful.current = true;
  }, [removeEdge]);

  const onEdgeDoubleClick = useCallback((_, edge) => {
    removeEdge(edge.id);
  }, [removeEdge]);

  const onDrop = useCallback((event) => {
    event.preventDefault();
    const raw = event.dataTransfer.getData('application/reactflow');
    if (!raw) return;

    const { nodeType } = JSON.parse(raw);
    if (!nodeType) return;

    const bounds = wrapperRef.current.getBoundingClientRect();
    const position = rfInstance.project({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });

    const nodeID = getNodeID(nodeType);
    addNode({ id: nodeID, type: nodeType, position, data: { id: nodeID, nodeType } });
  }, [rfInstance, getNodeID, addNode]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // CSS custom properties drive the ProximityDotBackground spotlight;
  // we set them on the wrapper so the canvas component can read them via closest()
  const handleMouseMove = useCallback((e) => {
    if (!wrapperRef.current) return;
    const bounds = wrapperRef.current.getBoundingClientRect();
    wrapperRef.current.style.setProperty('--bg-spotlight-x', `${e.clientX - bounds.left}px`);
    wrapperRef.current.style.setProperty('--bg-spotlight-y', `${e.clientY - bounds.top}px`);
    wrapperRef.current.style.setProperty('--bg-spotlight-opacity', '1');
  }, []);

  const handleMouseLeave = useCallback(() => {
    wrapperRef.current?.style.setProperty('--bg-spotlight-opacity', '0');
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="pipeline-canvas-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onEdgeUpdate={handleEdgeUpdate}
        onEdgeUpdateStart={onEdgeUpdateStart}
        onEdgeUpdateEnd={onEdgeUpdateEnd}
        onEdgeDoubleClick={onEdgeDoubleClick}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setRfInstance}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        proOptions={proOptions}
        snapGrid={snapGrid}
        snapToGrid
        fitView
      >
        <ProximityDotBackground />
        <Controls />
        <MiniMap
          nodeColor={(n) => {
            const colors = {
              customInput: '#6366f1', llm: '#f59e0b', customOutput: '#10b981',
              text: '#3b82f6', filter: '#ef4444', merge: '#8b5cf6',
              transform: '#06b6d4', api: '#f97316', note: '#eab308',
            };
            return colors[n.type] || '#4a5578';
          }}
          maskColor="rgba(6,11,24,0.7)"
        />
      </ReactFlow>
    </div>
  );
};
