import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import './CircularQueue.css';
import { parseInteger } from '../utils/numbers';

interface CircularQueueProps {
  onBack: () => void;
}

function CircularQueue({ onBack }: CircularQueueProps) {
  const [size, setSize] = useState<number | null>(null);
  const [sizeInput, setSizeInput] = useState('');
  const [queue, setQueue] = useState<(number | null)[]>([]);
  const [front, setFront] = useState(-1);
  const [rear, setRear] = useState(-1);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('');
  const [showInput, setShowInput] = useState(false);

  const initializeQueue = () => {
    const s = parseInteger(sizeInput);
    if (s === null || s < 1 || s > 10) {
      showMessage('Queue size must be between 1 and 10', 'error');
      return;
    }
    setSize(s);
    setQueue(new Array(s).fill(null));
    setFront(-1);
    setRear(-1);
    showMessage(`Circular Queue initialized with size ${s}`, 'success');
  };

  const handleEnqueue = () => {
    if (!showInput) {
      setShowInput(true);
      return;
    }

    if (size === null) return;

    if (inputValue.trim() === '') {
      showMessage('Please enter a value', 'error');
      return;
    }

    const value = parseInteger(inputValue);
    if (value === null) {
      showMessage('Please enter a valid whole number', 'error');
      return;
    }

    if ((rear + 1) % size === front) {
      showMessage('Queue is full! Cannot enqueue.', 'error');
      return;
    }

    const newQueue = [...queue];

    if (front === -1) {
      setFront(0);
      setRear(0);
      newQueue[0] = value;
    } else {
      const newRear = (rear + 1) % size;
      setRear(newRear);
      newQueue[newRear] = value;
    }

    setQueue(newQueue);
    setInputValue('');
    setShowInput(false);
    showMessage(`Enqueued ${value} to the circular queue`, 'success');
  };

  const handleDequeue = () => {
    if (size === null) return;

    if (front === -1) {
      showMessage('Queue is empty! Cannot dequeue.', 'error');
      return;
    }

    const dequeuedValue = queue[front];
    const newQueue = [...queue];
    newQueue[front] = null;

    if (front === rear) {
      setFront(-1);
      setRear(-1);
    } else {
      setFront((front + 1) % size);
    }

    setQueue(newQueue);
    showMessage(`Dequeued ${dequeuedValue} from the circular queue`, 'success');
  };

  const showMessage = (msg: string, _type: 'success' | 'error' | 'info') => {
    void _type;
    setMessage(msg); // ❌ removed auto-clear
  };

  const getCircularPosition = (index: number, total: number) => {
    const angle = (index * 360) / total - 90;
    const radius = 150;
    const x = radius * Math.cos((angle * Math.PI) / 180);
    const y = radius * Math.sin((angle * Math.PI) / 180);
    return { x, y };
  };

  if (size === null) {
    return (
      <div className="ds-container">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={20} /> Back
        </button>

        <h1 className="ds-title">Circular Queue</h1>

        <div className="size-input-container">
          <h2 className="size-title">Set Queue Size (1–10)</h2>
          <input
            type="text"
            inputMode="numeric"
            value={sizeInput}
            onChange={(e) => setSizeInput(e.target.value)}
            className="input-field"
            placeholder="1 to 10"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && initializeQueue()}
          />
          <button onClick={initializeQueue} className="btn btn-primary">
            Initialize
          </button>
        </div>

        {message && <div className="message message-error">{message}</div>}
      </div>
    );
  }

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} /> Back
      </button>

      <h1 className="ds-title">Circular Queue (Size: {size})</h1>
      <p className="ds-definition">
        Front: {front === -1 ? 'N/A' : front} | Rear: {rear === -1 ? 'N/A' : rear}
      </p>

      <div className="controls">
        {showInput && (
          <input
            type="text"
            inputMode="numeric"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="input-field"
            placeholder="Enter a number"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleEnqueue()}
          />
        )}
        <button onClick={handleEnqueue} className="btn btn-primary">
          Enqueue
        </button>
        <button onClick={handleDequeue} className="btn btn-secondary">
          Dequeue
        </button>
      </div>

      {message && (
        <div
          className={`message ${
            message.includes('empty') ||
            message.includes('full') ||
            message.includes('valid')
              ? 'message-error'
              : 'message-success'
          }`}
        >
          {message}
        </div>
      )}

      <div className="visualization">
        <div className="circular-queue-container">
          {queue.map((value, index) => {
            const pos = getCircularPosition(index, size);
            const isFront = index === front;
            const isRear = index === rear;

            return (
              <div
                key={index}
                className={`circular-box ${
                  value !== null ? 'filled' : ''
                } ${isFront ? 'front-marker' : ''} ${
                  isRear ? 'rear-marker' : ''
                }`}
                style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
              >
                <div className="box-content">
                  {value !== null ? value : index}
                </div>
                {isFront && <div className="marker">F</div>}
                {isRear && <div className="marker">R</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CircularQueue;
