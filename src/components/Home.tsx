import { Database, ListOrdered, Circle, TrendingUp, Link, Link2, Repeat, GitBranch } from 'lucide-react';
import './Home.css';

interface HomeProps {
  onSelectDS: (ds: string) => void;
}

function Home({ onSelectDS }: HomeProps) {
  const dataStructures = [
    { id: 'stack', name: 'Stack', icon: Database },
    { id: 'queue', name: 'Queue', icon: ListOrdered },
    { id: 'circular-queue', name: 'Circular Queue', icon: Circle },
    { id: 'priority-queue', name: 'Priority Queue', icon: TrendingUp },
    { id: 'singly-linked-list', name: 'Singly Linked List', icon: Link },
    { id: 'doubly-linked-list', name: 'Doubly Linked List', icon: Link2 },
    { id: 'circular-singly-linked-list', name: 'Circular Singly Linked List', icon: Repeat },
    { id: 'circular-doubly-linked-list', name: 'Circular Doubly Linked List', icon: GitBranch },
  ];

  return (
    <div className="home-container">
      <h1 className="home-title">Choose a Data Structure</h1>
      <p className="home-subtitle">Learn and visualize data structures interactively</p>

      <div className="cards-grid">
        {dataStructures.map((ds) => {
          const Icon = ds.icon;
          return (
            <div
              key={ds.id}
              className="ds-card"
              onClick={() => onSelectDS(ds.id)}
            >
              <Icon className="card-icon" size={48} />
              <h3 className="card-title">{ds.name}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;
