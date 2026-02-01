import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import './Queue.css';

interface QueueProps {
  onBack: () => void;
}

function Queue({ onBack }: QueueProps) {
  const [queue, setQueue] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeType, setActiveType] = useState<'enqueue' | 'dequeue' | null>(null);
  const [dequeueElement, setDequeueElement] = useState<number | null>(null);

  const showMessage = (msg: string) => setMessage(msg);

  // ENQUEUE
  const handleEnqueue = () => {
    if (!showInput) {
      setShowInput(true);
      return;
    }

    if (inputValue.trim() === '') {
      showMessage('Please enter a value');
      return;
    }

    const value = parseInt(inputValue);
    if (isNaN(value)) {
      showMessage('Please enter a valid number');
      return;
    }

    const newQueue = [...queue, value];
    setQueue(newQueue);
    setActiveIndex(newQueue.length - 1);
    setActiveType('enqueue');
    setInputValue('');
    setShowInput(false);
    showMessage(`Enqueued: [ ${value} ]`);

    setTimeout(() => {
      setActiveIndex(null);
      setActiveType(null);
    }, 800);
  };

  // DEQUEUE
  const handleDequeue = () => {
    setShowInput(false);

    if (queue.length === 0) {
      showMessage('Queue is empty! Cannot dequeue.');
      return;
    }

    const removed = queue[0];
    setActiveIndex(0);
    setActiveType('dequeue');
    setDequeueElement(removed);

    setTimeout(() => {
      setQueue(queue.slice(1));
      setActiveIndex(null);
      setActiveType(null);
      setDequeueElement(null);
      showMessage(`Dequeued: [ ${removed} ]`);
    }, 800);
  };

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} /> Back
      </button>

      <h1 className="ds-title">Queue</h1>
      <p className="ds-definition">
        A Queue is a linear data structure that follows the FIFO (First In First Out) principle.
        The first element added is the first one to be removed.
      </p>

      <div className="controls">
        {showInput && (
          <input
            type="text"
            className="input-field"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter a number"
            autoFocus
            onKeyPress={(e) => e.key === 'Enter' && handleEnqueue()}
          />
        )}
        <button onClick={handleEnqueue} className="btn btn-primary">Enqueue</button>
        <button onClick={handleDequeue} className="btn btn-secondary">Dequeue</button>
      </div>

      {message && (
        <div className={`message`}>
          {message}
        </div>
      )}

      <div className="visualization">
        <div className="queue-container">
          {queue.length === 0 && dequeueElement === null ? (
            <div className="empty-state">Queue is Empty</div>
          ) : (
            <>
              <div className="queue-labels">
                <div className="label-front">FRONT →</div>
                <div className="label-rear">← REAR</div>
              </div>
              <div className="queue-elements">
                {queue.map((value, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <div
                      key={index}
                      className={`queue-box
                        ${isActive && activeType === 'enqueue' ? 'enqueue-anim' : ''}
                      `}
                    >
                      {value}
                    </div>
                  );
                })}

                {/* Dequeue element animation */}
                {dequeueElement !== null && (
                  <div className="queue-box dequeue-anim">
                    {dequeueElement}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Queue;
