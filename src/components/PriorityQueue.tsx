import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import './PriorityQueue.css';

interface PriorityQueueProps {
  onBack: () => void;
}

interface QueueElement {
  value: number;
  priority: number;
  id: number;
}

function PriorityQueue({ onBack }: PriorityQueueProps) {
  const [queue, setQueue] = useState<QueueElement[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [inputPriority, setInputPriority] = useState('');
  const [message, setMessage] = useState('');
  const [removingId, setRemovingId] = useState<number | null>(null);

  const handleInsert = () => {
    if (inputValue.trim() === '' || inputPriority.trim() === '') {
      setMessage('Please enter both value and priority');
      return;
    }

    const value = parseInt(inputValue);
    const priority = parseInt(inputPriority);

    if (isNaN(value) || isNaN(priority)) {
      setMessage('Please enter valid numbers');
      return;
    }

    const newElement: QueueElement = {
      value,
      priority,
      id: Date.now(),
    };

    const newQueue = [...queue, newElement];
    newQueue.sort((a, b) => b.priority - a.priority);

    setQueue(newQueue);
    setInputValue('');
    setInputPriority('');
    setMessage(`Inserted ${value} (P=${priority})`);
  };

  const handleDelete = () => {
    if (queue.length === 0) {
      setMessage('Queue is empty! Cannot delete.');
      return;
    }

    const first = queue[0];
    setRemovingId(first.id);

    setTimeout(() => {
      setQueue((prev) => prev.slice(1));
      setRemovingId(null);
      setMessage(`Deleted ${first.value} (P=${first.priority})`);
    }, 400);
  };

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} /> Back
      </button>

      <h1 className="ds-title">Priority Queue</h1>
      <br />
      <p className="ds-definition">
        A Priority Queue is an abstract data type where each element has a priority.
        Elements with higher priority are served before elements with lower priority.
      </p>
      <br />

      <div className="controls">
        <input
          className="input-field"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Value"
        />
        <input
          className="input-field"
          value={inputPriority}
          onChange={(e) => setInputPriority(e.target.value)}
          placeholder="Priority"
        />
        <button className="btn btn-primary" onClick={handleInsert}>
          Insert
        </button>
        <button className="btn btn-secondary" onClick={handleDelete}>
          Delete Highest
        </button>
      </div>

      {message && <div className="message message-success">{message}</div>}

      <div className="visualization">
        {queue.length === 0 ? (
          <div className="empty-state">Priority Queue is Empty</div>
        ) : (
          <>
            <div className="queue-label">FRONT (Highest Priority)</div>
            <div className="queue-line">
              {queue.map((el) => (
                <div
                  key={el.id}
                  className={`priority-box ${removingId === el.id ? 'dequeue' : 'enqueue'
                    }`}
                >
                  <div className="box-value">{el.value}</div>
                  <div className="box-priority">P: {el.priority}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PriorityQueue;
