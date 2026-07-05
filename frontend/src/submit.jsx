// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { Play, CheckCircle2, XCircle, AlertTriangle, Loader2 } from 'lucide-react';

const BACKEND = 'http://localhost:8000';

export const SubmitButton = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { nodes, edges } = useStore((s) => ({ nodes: s.nodes, edges: s.edges }));

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      setError('Add at least one node to the canvas before submitting.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${BACKEND}/pipelines/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message.includes('fetch') ? 'Could not reach backend — is it running on :8000?' : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="pipeline-footer">
        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Play fill="currentColor" />
              <span>Run Pipeline</span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="modal-overlay" onClick={() => setError(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <AlertTriangle className="text-warning" size={20} />
              <p className="modal-title">Error</p>
            </div>
            <p style={{ color: '#9ca3af', fontSize: 13, margin: '0 0 20px', lineHeight: 1.5 }}>{error}</p>
            <button className="modal-close-btn" onClick={() => setError(null)}>Dismiss</button>
          </div>
        </div>
      )}

      {result && (
        <div className="modal-overlay" onClick={() => setResult(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: 4 }}>
              <p className="modal-title">Pipeline Analysis</p>
            </div>
            <p className="modal-subtitle">Results from the parse endpoint</p>
            <div className="modal-stats">
              <div className="modal-stat">
                <div className="modal-stat-value">{result.num_nodes}</div>
                <div className="modal-stat-label">Nodes</div>
              </div>
              <div className="modal-stat">
                <div className="modal-stat-value">{result.num_edges}</div>
                <div className="modal-stat-label">Edges</div>
              </div>
              <div className="modal-stat">
                <div className={`modal-stat-value ${result.is_dag ? 'dag-true' : 'dag-false'}`}>
                  {result.is_dag ? (
                    <CheckCircle2 className="inline text-success" size={20} style={{ verticalAlign: 'middle' }} />
                  ) : (
                    <XCircle className="inline text-error" size={20} style={{ verticalAlign: 'middle' }} />
                  )}
                </div>
                <div className="modal-stat-label" style={{ marginTop: 6 }}>Is DAG</div>
              </div>
            </div>
            {!result.is_dag && (
              <div style={{
                display: 'flex', gap: 8, fontSize: 12, color: '#f87171', margin: '0 0 20px',
                padding: '10px 12px', borderRadius: 8,
                background: 'rgba(248,113,113,0.06)',
                border: '1px solid rgba(248,113,113,0.15)',
                lineHeight: 1.4
              }}>
                <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>Cycle detected — this pipeline cannot be executed as-is.</span>
              </div>
            )}
            <button className="modal-close-btn" onClick={() => setResult(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
};
