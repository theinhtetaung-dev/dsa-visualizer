import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import './Stack.css';

interface StackProps {
  onBack: () => void;
}

function Stack({ onBack }: StackProps) {
  const [stack, setStack] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeType, setActiveType] = useState<'pop' | 'peek' | 'push' | null>(null);
  const [poppingElement, setPoppingElement] = useState<number | null>(null);
  const [showInput, setShowInput] = useState(false);

  const showMessage = (msg: string) => setMessage(msg);

  // PUSH
  const handlePush = () => {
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

    const newStack = [...stack, value];
    setStack(newStack);
    setActiveIndex(newStack.length - 1);
    setActiveType('push');

    setInputValue('');
    setShowInput(false);
    showMessage(`Pushed: [ ${value} ]`);

    setTimeout(() => {
      setActiveIndex(null);
      setActiveType(null);
    }, 800);
  };

  // POP
  const handlePop = () => {
    setShowInput(false);

    if (stack.length === 0) {
      showMessage('Stack is empty! Cannot pop.');
      return;
    }

    const topIndex = stack.length - 1;
    const poppedValue = stack[topIndex];

    setActiveIndex(topIndex);
    setActiveType('pop');
    setPoppingElement(poppedValue);

    // Add disappear animation
    setTimeout(() => {
      const el = document.querySelector('.pop-anim');
      el?.classList.add('disappear');
    }, 10);

    setTimeout(() => {
      setStack((prev) => prev.slice(0, -1));
      setActiveIndex(null);
      setActiveType(null);
      setPoppingElement(null);
      showMessage(`Popped: [ ${poppedValue} ]`);
    }, 800);
  };

  // PEEK
  const handlePeek = () => {
    setShowInput(false);

    if (stack.length === 0) {
      showMessage('Stack is empty! Nothing to peek.');
      return;
    }

    const topIndex = stack.length - 1;
    const topValue = stack[topIndex];

    setActiveIndex(topIndex);
    setActiveType('peek');
    showMessage(`Peeked: [ ${topValue} ]`);

    setTimeout(() => {
      setActiveIndex(null);
      setActiveType(null);
    }, 800);
  };

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} /> Back
      </button>

      <h1 className="ds-title">Stack</h1>
      <p className="ds-definition">
        A Stack is a linear data structure that follows the LIFO principle.
        The last element added is the first one to be removed.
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
            onKeyPress={(e) => e.key === 'Enter' && handlePush()}
          />
        )}
        <button onClick={handlePush} className="btn btn-primary">Push</button>
        <button onClick={handlePop} className="btn btn-secondary">Pop</button>
        <button onClick={handlePeek} className="btn btn-info">Peek</button>
      </div>

      {message && (
        <div className="message">{message}</div>
      )}

      <div className="visualization">
        <div className="stack-container">
          {stack.length === 0 && poppingElement === null ? (
            <div className="empty-state">Stack is Empty</div>
          ) : (
            <>
              <div className="label-top">← TOP</div>
              <div className="stack-elements">
                {[...stack].reverse().map((value, index) => {
                  const realIndex = stack.length - 1 - index;
                  const isActive = realIndex === activeIndex;
                  return (
                    <div
                      key={index}
                      className={`stack-box
                        ${isActive && activeType === 'push' ? 'push-anim' : ''}
                        ${isActive && activeType === 'peek' ? 'peek-anim' : ''}
                      `}
                    >
                      {value}
                    </div>
                  );
                })}

                {/* Popping element for animation */}
                {poppingElement !== null && (
                  <div className="stack-box pop-anim">{poppingElement}</div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Stack;
