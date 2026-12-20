import { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import './DoublyLinkedList.css';
import { parseInteger } from '../utils/numbers';

interface DoublyLinkedListProps {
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

const generateAddress = () => {
  ADDRESS += 1000;
  return ADDRESS;
};

export default function DoublyLinkedList({ onBack }: DoublyLinkedListProps) {
  const [list, setList] = useState<Node[]>([]);
  const [value, setValue] = useState('');
  const [activeAction, setActiveAction] = useState<string | null>(null);

  /* ---------- INSERT ---------- */
  const insertNodeAt = (data: number, index: number) => {
    const newNode: Node = {
      id: NODE_ID++,
      data,
      address: generateAddress(),
      prev: null,
      next: null,
    };

    const updated = [...list];

    if (updated.length === 0) {
      updated.push(newNode);
    } else {
      const prevNode = index > 0 ? updated[index - 1] : null;
      const nextNode = index < updated.length ? updated[index] : null;

      if (prevNode) {
        newNode.prev = prevNode.address;
        prevNode.next = newNode.address;
      }
      if (nextNode) {
        newNode.next = nextNode.address;
        nextNode.prev = newNode.address;
      }

      updated.splice(index, 0, newNode);
    }

    setList([...updated]);
  };

  /* ---------- DELETE ---------- */
  const deleteNodeAt = (index: number) => {
    if (list.length === 1) {
      setList([]);
      return;
    }

    const updated = [...list];
    const prevNode = index > 0 ? updated[index - 1] : null;
    const nextNode = index < updated.length - 1 ? updated[index + 1] : null;

    if (prevNode) {
      prevNode.next = nextNode ? nextNode.address : null;
    }
    if (nextNode) {
      nextNode.prev = prevNode ? prevNode.address : null;
    }

    updated.splice(index, 1);
    setList([...updated]);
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

    if (activeAction === 'Insert Begin') insertNodeAt(v, 0);
    if (activeAction === 'Insert End') insertNodeAt(v, list.length);
    if (activeAction === 'Delete by Value') {
      const i = list.findIndex(n => n.data === v);
      if (i !== -1) deleteNodeAt(i);
    }

    setValue('');
    setActiveAction(null);
  };

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>Back</button>
      <h1 className="ds-title">Doubly Linked List</h1>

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
            type="text"
            inputMode="numeric"
            className="input-field"
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="Value"
            autoFocus
            onKeyDown={e => e.key === 'Enter' && executeAction()}
          />
          <button className="btn execute-btn" onClick={executeAction}>Execute</button>
        </div>
      )}

      <div className="linked-list-container">
        {list.length > 0 && <div className="head-label">HEAD →</div>}

        <div className="list-nodes-fixed">
          {list.map((node, i) => (
            <div
              key={node.id}
              className="node-wrapper-fixed"
              style={{ left: `${i * 220}px` }}
            >
              <div className="list-node">
                <div className="node-data-address">
                  <div className="node-address">{node.prev !== null ? node.prev : 'NULL'}</div>
                  <div className="divider-vertical-full"></div>
                  <div className="node-data">{node.data}</div>
                  <div className="divider-vertical-full"></div>
                  <div className="node-address">{node.next !== null ? node.next : 'NULL'}</div>
                </div>
              </div>

              {i < list.length - 1 && (
                <div className="dll-arrows-container">
                  <ArrowRight size={26} />
                  <ArrowLeft size={26} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
