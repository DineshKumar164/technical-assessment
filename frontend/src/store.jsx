import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  updateEdge,
} from 'reactflow';

// Accent colors duplicated here to avoid a circular import with the edge component.
// Both places need the same map — not worth a shared module for this size.
const NODE_COLORS = {
  customInput: '#818cf8', llm: '#fbbf24', customOutput: '#34d399',
  text: '#60a5fa', filter: '#f87171', merge: '#a78bfa',
  transform: '#22d3ee', api: '#fb923c', note: '#facc15',
};

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) newIDs[type] = 0;
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
  },

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    const sourceNode = get().nodes.find((n) => n.id === connection.source);
    const color = NODE_COLORS[sourceNode?.type] || '#818cf8';
    set({
      edges: addEdge({ ...connection, type: 'ethereal', data: { color } }, get().edges),
    });
  },

  onEdgeUpdate: (oldEdge, newConnection) => {
    set({ edges: updateEdge(oldEdge, newConnection, get().edges) });
  },

  removeEdge: (edgeId) => {
    set({ edges: get().edges.filter((e) => e.id !== edgeId) });
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          node.data = { ...node.data, [fieldName]: fieldValue };
        }
        return node;
      }),
    });
  },

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
    });
  },
}));
