import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import './CircularDoublyLinkedList.css'; // reuse SAME css

interface CircularSinglyLinkedListProps {
  onBack: () => void;
}

interface Node {
  id: number;
  data: number;
  address: number;
  next: number | null;
}

let NODE_ID = 0;
let ADDRESS = 1000;

export default function CircularSinglyLinkedList({ onBack }: CircularSinglyLinkedListProps) {
  const [list, setList] = useState<Node[]>([]);
  const [value, setValue] = useState('');
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const updateLinks = (nodes: Node[]) =>
    nodes.map((n, i) => ({
      ...n,
      next: nodes.length > 0 ? nodes[(i + 1) % nodes.length].address : null,
    }));

  const insertNodeAt = (data: number, index: number) => {
    ADDRESS += 1000;
    const newNode: Node = {
      id: NODE_ID++,
      data,
      address: ADDRESS,
      next: null,
    };

    const updated = [...list];
    updated.splice(index, 0, newNode);
    setList(updateLinks(updated));
  };

  const deleteNodeAt = (index: number) => {
    const updated = [...list];
    updated.splice(index, 1);
    setList(updateLinks(updated));
  };

  const handleActionClick = (action: string) => {
    setActiveAction(action);

    if (action === 'Delete Begin' && list.length) {
      deleteNodeAt(0);
      setActiveAction(null);
    }

    if (action === 'Delete End' && list.length) {
      deleteNodeAt(list.length - 1);
      setActiveAction(null);
    }
  };

  const executeAction = () => {
    if (!activeAction || value.trim() === '') return;
    const v = parseInt(value);
    if (isNaN(v)) return;

    switch (activeAction) {
      case 'Insert Begin':
        insertNodeAt(v, 0);
        break;
      case 'Insert End':
        insertNodeAt(v, list.length);
        break;
      case 'Delete by Value': {
        const i = list.findIndex(n => n.data === v);
        if (i !== -1) deleteNodeAt(i);
        break;
      }
    }

    setValue('');
    setActiveAction(null);
  };

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>Back</button>
      <h1 className="ds-title">Circular Singly Linked List</h1>

      <div className="controls">
        {['Insert Begin','Insert End','Delete Begin','Delete End','Delete by Value'].map(btn => (
          <button
            key={btn}
            className={`btn ${btn.includes('Insert') ? 'insert' : 'danger'} ${activeAction === btn ? 'active' : ''}`}
            onClick={() => handleActionClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>

      {activeAction && ['Insert Begin','Insert End','Delete by Value'].includes(activeAction) && (
        <div className="input-container">
          <input
            className="input-field"
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="Value"
          />
          <button className="btn execute-btn" onClick={executeAction}>
            Execute
          </button>
        </div>
      )}

      {/* LINKED LIST DISPLAY */}
      <div className="linked-list-container">
        {list.length > 0 && <div className="head-label">HEAD →</div>}

        <div className="list-nodes-fixed">
          {list.map((node, i) => (
            <div
              key={node.id}
              className="node-wrapper-fixed"
              style={{ left: `${i * 200}px` }}
            >
              <div className="list-node">
                <div className="node-data-address">
                  <div className="node-data">{node.data}</div>
                  <div className="divider-vertical-full"></div>
                  <div className="node-address">{node.next ?? 'NULL'}</div>
                </div>
              </div>

              {/* EXISTING arrows remain unchanged */}
              {list.length > 1 && (
                <div className="dll-arrows-container">
                  <ArrowRight size={28} color="white" />
                </div>
              )}
            </div>
          ))}

          {/* ONLY add text behind the last node (NO arrow added) */}
          {list.length > 0 && (
            <div
              className="tail-to-head-text"
              style={{ left: `${(list.length - 1) * 200 + 180}px` }}
            >
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Head address
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
