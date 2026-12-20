import { useState } from 'react';
import Home from './components/Home';
import Stack from './components/Stack';
import Queue from './components/Queue';
import CircularQueue from './components/CircularQueue';
import PriorityQueue from './components/PriorityQueue';
import SinglyLinkedList from './components/SinglyLinkedList';
import DoublyLinkedList from './components/DoublyLinkedList';
import CircularSinglyLinkedList from './components/CircularSinglyLinkedList';
import CircularDoublyLinkedList from './components/CircularDoublyLinkedList';
import SortingVisualizer from './components/SortingVisualizer';
import BinarySearchTree from './components/BinarySearchTree';

function App() {
  const [selectedDS, setSelectedDS] = useState<string | null>(null);

  const renderComponent = () => {
    switch (selectedDS) {
      case 'sorting':
        return <SortingVisualizer onBack={() => setSelectedDS(null)} />;
      case 'bst':
        return <BinarySearchTree onBack={() => setSelectedDS(null)} />;
      case 'stack':
        return <Stack onBack={() => setSelectedDS(null)} />;
      case 'queue':
        return <Queue onBack={() => setSelectedDS(null)} />;
      case 'circular-queue':
        return <CircularQueue onBack={() => setSelectedDS(null)} />;
      case 'priority-queue':
        return <PriorityQueue onBack={() => setSelectedDS(null)} />;
      case 'singly-linked-list':
        return <SinglyLinkedList onBack={() => setSelectedDS(null)} />;
      case 'doubly-linked-list':
        return <DoublyLinkedList onBack={() => setSelectedDS(null)} />;
      case 'circular-singly-linked-list':
        return <CircularSinglyLinkedList onBack={() => setSelectedDS(null)} />;
      case 'circular-doubly-linked-list':
        return <CircularDoublyLinkedList onBack={() => setSelectedDS(null)} />;
      default:
        return <Home onSelectDS={setSelectedDS} />;
    }
  };

  return <div>{renderComponent()}</div>;
}

export default App;
