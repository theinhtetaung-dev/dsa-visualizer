import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import './SinglyLinkedList.css';
import { parseInteger } from '../utils/numbers';

interface SinglyLinkedListProps {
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

function SinglyLinkedList({ onBack }: SinglyLinkedListProps) {
  const [list, setList] = useState<Node[]>([]);
  const [value, setValue] = useState('');
  const [target, setTarget] = useState('');
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const updateLinks = (nodes: Node[]) =>
    nodes.map((n, i) => ({ ...n, next: i < nodes.length - 1 ? nodes[i + 1].address : null }));

  const handleActionClick = (action: string) => {
    setActiveAction(action);

    // Immediate delete for Delete Begin/End
    if (action === 'Delete Begin' && list.length > 0) {
      deleteNode(0);
      setActiveAction(null);
    }
    if (action === 'Delete End' && list.length > 0) {
      deleteNode(list.length - 1);
      setActiveAction(null);
    }
  };

  const insertNodeAt = (newNode: Node, index: number) => {
    // Move nodes after index to the right
    const updated = [...list];
    updated.splice(index, 0, newNode);
    setList(updateLinks(updated));
  };

  const deleteNode = (index: number) => {
    const updated = [...list];
    updated.splice(index, 1);
    setList(updateLinks(updated));
  };

  const executeAction = () => {
    if (!activeAction) return;
    const v = parseInteger(value);
    const t = parseInteger(target);

    switch (activeAction) {
      case 'Insert Begin':
        if (v === null) return;
        ADDRESS += 1000;
        insertNodeAt({ id: NODE_ID++, data: v, address: ADDRESS, next: null }, 0);
        setValue('');
        break;

      case 'Insert End':
        if (v === null) return;
        ADDRESS += 1000;
        insertNodeAt({ id: NODE_ID++, data: v, address: ADDRESS, next: null }, list.length);
        setValue('');
        break;

      case 'Insert Before': {
        if (v === null || t === null) return;
        const iBefore = list.findIndex(n => n.data === t);
        if (iBefore === -1) return;
        ADDRESS += 1000;
        insertNodeAt({ id: NODE_ID++, data: v, address: ADDRESS, next: null }, iBefore);
        setValue('');
        setTarget('');
        break;
      }

      case 'Insert After': {
        if (v === null || t === null) return;
        const iAfter = list.findIndex(n => n.data === t);
        if (iAfter === -1) return;
        ADDRESS += 1000;
        insertNodeAt({ id: NODE_ID++, data: v, address: ADDRESS, next: null }, iAfter + 1);
        setValue('');
        setTarget('');
        break;
      }

      case 'Delete by Value': {
        if (v === null) return;
        const iDel = list.findIndex(n => n.data === v);
        if (iDel === -1) return;
        deleteNode(iDel);
        setValue('');
        break;
      }
    }

    setActiveAction(null);
  };

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>Back</button>
      <h1 className="ds-title">Singly Linked List</h1>

      {/* Buttons */}
      <div className="controls">
        {['Insert Begin','Insert End','Insert Before','Insert After','Delete Begin','Delete End','Delete by Value'].map(btn => (
          <button
            key={btn}
            className={`btn ${['Insert Begin','Insert End','Insert Before','Insert After'].includes(btn) ? 'insert' : 'danger'} ${activeAction === btn ? 'active' : ''}`}
            onClick={() => handleActionClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>

      {/* Input for insert/delete by value */}
      {activeAction && ['Insert Begin','Insert End','Insert Before','Insert After','Delete by Value'].includes(activeAction) && (
        <div className="input-container centered">
          <input
            type="text"
            inputMode="numeric"
            placeholder="Value"
            className="input-field"
            value={value}
            onChange={e => setValue(e.target.value)}
            autoFocus
            onKeyDown={e => e.key === 'Enter' && executeAction()}
          />
          {['Insert Before','Insert After'].includes(activeAction) && (
            <input
              type="text"
              inputMode="numeric"
              placeholder="Target"
              className="input-field"
              value={target}
              onChange={e => setTarget(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && executeAction()}
            />
          )}
          <button className="btn execute-btn" onClick={executeAction}>Execute</button>
        </div>
      )}

      {/* Linked list display */}
      <div className="linked-list-container">
        {list.length > 0 && <div className="head-label">HEAD →</div>}
        <div className="list-nodes-fixed">
          {list.map((node, i) => (
            <div
              key={node.id}
              className="node-wrapper-fixed"
              style={{ left: `${i * 180}px`, transition: 'left 1.5s ease' }}
            >
              <div className="list-node">
                <div className="node-data-address">
                  <div className="node-data">{node.data}</div>
                  <div className="divider-vertical-full"></div>
                  <div className="node-address">{node.next !== null ? node.next : 'NULL'}</div>
                </div>
              </div>
              {i < list.length - 1 && <ArrowRight size={28} color="white" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SinglyLinkedList;
