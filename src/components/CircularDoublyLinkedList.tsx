import { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import './CircularDoublyLinkedList.css';
import { parseInteger } from '../utils/numbers';

interface CircularDoublyLinkedListProps {
  onBack: () => void;
}

interface Node {
  id: number;
  data: number;
  address: number;
  prev: number | null;
  next: number | null;
}

let NODE_ID = 0;
let ADDRESS = 1000;

export default function CircularDoublyLinkedList({ onBack }: CircularDoublyLinkedListProps) {
  const [list, setList] = useState<Node[]>([]);
  const [value, setValue] = useState('');
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [animatingNodes, setAnimatingNodes] = useState<number[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);

  const updateLinks = (nodes: Node[]) =>
    nodes.map((n, i) => ({
      ...n,
      prev: nodes.length ? nodes[(i - 1 + nodes.length) % nodes.length].address : null,
      next: nodes.length ? nodes[(i + 1) % nodes.length].address : null,
    }));

  const insertNodeAt = (data: number, index: number) => {
    ADDRESS += 1000;
    const newNode: Node = {
      id: NODE_ID++,
      data,
      address: ADDRESS,
      prev: null,
      next: null,
    };

    const updated = [...list];
    updated.splice(index, 0, newNode);

    setAnimatingNodes([newNode.id]);
    setList(updateLinks(updated));
  };

  const deleteNodeAt = (index: number) => {
    if (isDeleting || !list[index]) return;
    const nodeId = list[index].id;
    setAnimatingNodes([nodeId]);
    setIsDeleting(true);

    setTimeout(() => {
      setList(current => updateLinks(current.filter(node => node.id !== nodeId)));
      setAnimatingNodes([]);
      setIsDeleting(false);
    }, 400);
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
    const v = parseInteger(value);
    if (v === null) return;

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
      <h1 className="ds-title">Circular Doubly Linked List</h1>

      <div className="controls">
        {['Insert Begin', 'Insert End', 'Delete Begin', 'Delete End', 'Delete by Value'].map(btn => (
          <button
            key={btn}
            className={`btn ${btn.includes('Insert') ? 'insert' : 'danger'} ${
              activeAction === btn ? 'active' : ''
            }`}
            onClick={() => handleActionClick(btn)}
            disabled={isDeleting}
          >
            {btn}
          </button>
        ))}
      </div>

      {activeAction && ['Insert Begin', 'Insert End', 'Delete by Value'].includes(activeAction) && (
        <div className="input-container">
          <input
            type="text"
            inputMode="numeric"
            className="input-field"
            placeholder="Value"
            value={value}
            onChange={e => setValue(e.target.value)}
            autoFocus
            onKeyDown={e => e.key === 'Enter' && executeAction()}
          />
          <button className="btn execute-btn" onClick={executeAction}>Execute</button>
        </div>
      )}

      <div className="linked-list-container">
        {list.length > 0 && <div className="head-label">Head →</div>}

        <div className="list-nodes-fixed">
          {list.map((node, i) => (
            <div
              key={node.id}
              className={`node-wrapper-fixed ${
                animatingNodes.includes(node.id) ? 'node-animate' : ''
              }`}
              style={{ left: `${i * 220}px` }}
            >
              {list.length > 1 && i === 0 && (
                <div className="dll-arrow-front">
                  <span className="arrow-text">Tail</span>
                  <ArrowLeft size={26} color="white" />
                </div>
              )}

              <div className="list-node">
                <div className="node-data-address">
                  <div className="node-address">{node.prev}</div>
                  <div className="divider-vertical-full"></div>
                  <div className="node-data">{node.data}</div>
                  <div className="divider-vertical-full"></div>
                  <div className="node-address">{node.next}</div>
                </div>
              </div>

              {list.length > 1 && i !== list.length - 1 && (
                <div className="dll-arrows-container">
                  <ArrowRight size={26} color="white" />
                  <ArrowLeft size={26} color="white" />
                </div>
              )}

              {list.length > 1 && i === list.length - 1 && (
                <div className="dll-arrow-back">
                  <ArrowRight size={26} color="white" />
                  <span>Head</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
