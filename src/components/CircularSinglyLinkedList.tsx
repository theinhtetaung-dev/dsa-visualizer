import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import './CircularSinglyLinkedList.css';

interface CircularSinglyLinkedListProps {
  onBack: () => void;
}

function CircularSinglyLinkedList({ onBack }: CircularSinglyLinkedListProps) {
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
    return { x, y, angle: angle + 90 };
  };

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} />
        Back
      </button>

      <h1 className="ds-title">Circular Singly Linked List</h1>
      <p className="ds-definition">
        A Circular Singly Linked List is a variation of a singly linked list where
        the last node points back to the first node, forming a circular structure.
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
          <div className="circular-singly-container">
            <div className="label-head-circular">HEAD</div>
            <svg className="circular-svg" width="400" height="400" viewBox="-200 -200 400 400">
              {list.map((value, index) => {
                const pos = getCircularPosition(index, list.length);
                const nextPos = getCircularPosition((index + 1) % list.length, list.length);

                return (
                  <g key={index}>
                    <line
                      x1={pos.x}
                      y1={pos.y}
                      x2={nextPos.x}
                      y2={nextPos.y}
                      stroke="white"
                      strokeWidth="3"
                      markerEnd="url(#arrowhead)"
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
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="white" />
                </marker>
              </defs>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export default CircularSinglyLinkedList;
