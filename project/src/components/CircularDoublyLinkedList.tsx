import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import './CircularDoublyLinkedList.css';

interface CircularDoublyLinkedListProps {
  onBack: () => void;
}

function CircularDoublyLinkedList({ onBack }: CircularDoublyLinkedListProps) {
  const [list, setList] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [deleteValue, setDeleteValue] = useState('');
  const [message, setMessage] = useState('');

  const handleInsertBeginning = () => {
    if (inputValue.trim() === '') {
      showMessage('Please enter a value', 'error');
      return;
    }

    const value = parseInt(inputValue);
    if (isNaN(value)) {
      showMessage('Please enter a valid number', 'error');
      return;
    }

    setList([value, ...list]);
    setInputValue('');
    showMessage(`Inserted ${value} at the beginning`, 'success');
  };

  const handleInsertEnd = () => {
    if (inputValue.trim() === '') {
      showMessage('Please enter a value', 'error');
      return;
    }

    const value = parseInt(inputValue);
    if (isNaN(value)) {
      showMessage('Please enter a valid number', 'error');
      return;
    }

    setList([...list, value]);
    setInputValue('');
    showMessage(`Inserted ${value} at the end`, 'success');
  };

  const handleDelete = () => {
    if (deleteValue.trim() === '') {
      showMessage('Please enter a value to delete', 'error');
      return;
    }

    const value = parseInt(deleteValue);
    if (isNaN(value)) {
      showMessage('Please enter a valid number', 'error');
      return;
    }

    const index = list.indexOf(value);
    if (index === -1) {
      showMessage(`Value ${value} not found in the list`, 'error');
      return;
    }

    const newList = list.filter((_, i) => i !== index);
    setList(newList);
    setDeleteValue('');
    showMessage(`Deleted ${value} from the list`, 'success');
  };

  const showMessage = (msg: string, type: 'success' | 'error' | 'info') => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const getCircularPosition = (index: number, total: number) => {
    const angle = (index * 360) / total - 90;
    const radius = 150;
    const x = radius * Math.cos((angle * Math.PI) / 180);
    const y = radius * Math.sin((angle * Math.PI) / 180);
    return { x, y };
  };

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} />
        Back
      </button>

      <h1 className="ds-title">Circular Doubly Linked List</h1>
      <p className="ds-definition">
        A Circular Doubly Linked List is a variation where each node has two pointers (previous and next),
        and the first and last nodes are connected circularly in both directions.
      </p>

      <div className="controls">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter value"
          className="input-field"
        />
        <button onClick={handleInsertBeginning} className="btn btn-primary">Insert at Beginning</button>
        <button onClick={handleInsertEnd} className="btn btn-primary">Insert at End</button>
      </div>

      <div className="controls">
        <input
          type="text"
          value={deleteValue}
          onChange={(e) => setDeleteValue(e.target.value)}
          placeholder="Value to delete"
          className="input-field"
        />
        <button onClick={handleDelete} className="btn btn-secondary">Delete by Value</button>
      </div>

      {message && (
        <div className={`message ${message.includes('not found') || message.includes('valid') || message.includes('enter') ? 'message-error' : 'message-success'}`}>
          {message}
        </div>
      )}

      <div className="visualization">
        {list.length === 0 ? (
          <div className="empty-state">List is Empty</div>
        ) : (
          <div className="circular-doubly-container">
            <div className="label-head-circular">HEAD</div>
            <svg className="circular-svg" width="400" height="400" viewBox="-200 -200 400 400">
              {list.map((value, index) => {
                const pos = getCircularPosition(index, list.length);
                const nextPos = getCircularPosition((index + 1) % list.length, list.length);
                const prevPos = getCircularPosition((index - 1 + list.length) % list.length, list.length);

                const dx = nextPos.x - pos.x;
                const dy = nextPos.y - pos.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const offsetX = (dy / dist) * 10;
                const offsetY = (-dx / dist) * 10;

                return (
                  <g key={index}>
                    <line
                      x1={pos.x + offsetX}
                      y1={pos.y + offsetY}
                      x2={nextPos.x + offsetX}
                      y2={nextPos.y + offsetY}
                      stroke="white"
                      strokeWidth="2"
                      markerEnd="url(#arrowhead-forward)"
                    />
                    <line
                      x1={pos.x - offsetX}
                      y1={pos.y - offsetY}
                      x2={prevPos.x - offsetX}
                      y2={prevPos.y - offsetY}
                      stroke="rgba(255, 255, 255, 0.6)"
                      strokeWidth="2"
                      markerEnd="url(#arrowhead-backward)"
                    />
                    <g transform={`translate(${pos.x}, ${pos.y})`}>
                      <rect
                        x="-40"
                        y="-30"
                        width="80"
                        height="60"
                        fill="white"
                        stroke="#333"
                        strokeWidth="3"
                        rx="8"
                      />
                      <text
                        x="0"
                        y="8"
                        textAnchor="middle"
                        fontSize="24"
                        fontWeight="700"
                        fill="#333"
                      >
                        {value}
                      </text>
                    </g>
                  </g>
                );
              })}
              <defs>
                <marker
                  id="arrowhead-forward"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="white" />
                </marker>
                <marker
                  id="arrowhead-backward"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="rgba(255, 255, 255, 0.6)" />
                </marker>
              </defs>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export default CircularDoublyLinkedList;
