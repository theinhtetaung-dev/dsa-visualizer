import { useState } from 'react';
import { ArrowLeft, ArrowLeftRight } from 'lucide-react';
import './DoublyLinkedList.css';

interface DoublyLinkedListProps {
  onBack: () => void;
}

function DoublyLinkedList({ onBack }: DoublyLinkedListProps) {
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

  return (
    <div className="ds-container">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} />
        Back
      </button>

      <h1 className="ds-title">Doubly Linked List</h1>
      <p className="ds-definition">
        A Doubly Linked List is a linear data structure where each node contains data
        and two references: one to the next node and one to the previous node.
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
        <div className="doubly-list-container">
          {list.length === 0 ? (
            <div className="empty-state">List is Empty</div>
          ) : (
            <>
              <div className="label-head">HEAD</div>
              <div className="doubly-nodes">
                <div className="null-indicator">NULL</div>
                {list.map((value, index) => (
                  <div key={index} className="doubly-node-wrapper">
                    <div className="arrow-connector">
                      <ArrowLeftRight size={30} color="white" />
                    </div>
                    <div className="doubly-node">
                      <div className="node-prev">←</div>
                      <div className="node-data">{value}</div>
                      <div className="node-next">→</div>
                    </div>
                  </div>
                ))}
                <div className="arrow-connector">
                  <ArrowLeftRight size={30} color="white" />
                </div>
                <div className="null-indicator">NULL</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoublyLinkedList;
