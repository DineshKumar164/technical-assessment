// toolbar.js

import { DraggableNode } from './draggableNode';
import {
  Download,
  Brain,
  Upload,
  FileText,
  Filter,
  GitMerge,
  Binary,
  Globe,
  StickyNote
} from 'lucide-react';

const NODE_DEFS = [
  { type: 'customInput', label: 'Input',     icon: Download, color: '#818cf8' },
  { type: 'llm',         label: 'LLM',       icon: Brain, color: '#fbbf24' },
  { type: 'customOutput',label: 'Output',    icon: Upload, color: '#34d399' },
  { type: 'text',        label: 'Text',      icon: FileText, color: '#60a5fa' },
  { type: 'filter',      label: 'Filter',    icon: Filter, color: '#f87171' },
  { type: 'merge',       label: 'Merge',     icon: GitMerge, color: '#a78bfa' },
  { type: 'transform',   label: 'Transform', icon: Binary, color: '#22d3ee' },
  { type: 'api',         label: 'API Call',  icon: Globe, color: '#fb923c' },
  { type: 'note',        label: 'Note',      icon: StickyNote, color: '#facc15' },
];

export const PipelineToolbar = () => (
  <div className="pipeline-toolbar">
    <div className="toolbar-brand">
      <div className="toolbar-brand-logo">V</div>
      <span className="toolbar-brand-name">VectorShift</span>
    </div>
    <div className="toolbar-divider" />
    <span className="toolbar-label">Nodes</span>
    <div className="toolbar-nodes">
      {NODE_DEFS.map((n) => (
        <DraggableNode key={n.type} {...n} />
      ))}
    </div>
  </div>
);
