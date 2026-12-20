import { Database, ListOrdered, Circle, TrendingUp, Link, Link2, Repeat, GitBranch, BarChart3, Trees, ArrowRight, Sparkles, Play } from 'lucide-react';
import './Home.css';

interface HomeProps {
  onSelectDS: (ds: string) => void;
}

function Home({ onSelectDS }: HomeProps) {
  const dataStructures = [
    { id: 'stack', name: 'Stack', note: 'LIFO operations', icon: Database, tag: 'O(1)' },
    { id: 'queue', name: 'Queue', note: 'FIFO operations', icon: ListOrdered, tag: 'O(1)' },
    { id: 'circular-queue', name: 'Circular Queue', note: 'Wrap-around buffer', icon: Circle, tag: 'O(1)' },
    { id: 'priority-queue', name: 'Priority Queue', note: 'Priority ordered', icon: TrendingUp, tag: 'Heap' },
    { id: 'singly-linked-list', name: 'Singly Linked List', note: 'Forward pointers', icon: Link, tag: 'Linear' },
    { id: 'doubly-linked-list', name: 'Doubly Linked List', note: 'Two-way traversal', icon: Link2, tag: 'Linear' },
    { id: 'circular-singly-linked-list', name: 'Circular Singly List', note: 'Looped next pointer', icon: Repeat, tag: 'Circular' },
    { id: 'circular-doubly-linked-list', name: 'Circular Doubly List', note: 'Looped both ways', icon: GitBranch, tag: 'Circular' },
  ];

  return (
    <div className="home-container">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="home-nav">
        <div className="brand"><span className="brand-mark"><Sparkles size={19} /></span><span>AlgoFlow</span></div>
        <div className="nav-note"><span className="status-dot" /> Interactive learning lab</div>
      </header>
      <main className="home-main">
        <section className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> Learn by seeing every step</span>
          <h1 className="home-title">Algorithms you can<br/><em>see, touch & understand.</em></h1>
          <p className="home-subtitle">Explore classic algorithms and data structures through playful, step-by-step visualizations.</p>
          <div className="hero-actions"><button className="primary-cta" onClick={() => onSelectDS('sorting')}><Play size={17} fill="currentColor" /> Start visualizing</button><span>10 interactive modules</span></div>
        </section>
        <section className="featured-grid" aria-label="Featured modules">
          <button className="feature-card feature-sorting" onClick={() => onSelectDS('sorting')}><span className="feature-icon"><BarChart3 /></span><span><small>ALGORITHMS</small><strong>Sorting Lab</strong><p>Compare Bubble, Selection and Insertion Sort step by step.</p></span><ArrowRight className="feature-arrow" /></button>
          <button className="feature-card feature-tree" onClick={() => onSelectDS('bst')}><span className="feature-icon"><Trees /></span><span><small>TREES</small><strong>Binary Search Tree</strong><p>Insert, search and traverse a live binary tree.</p></span><ArrowRight className="feature-arrow" /></button>
        </section>
        <div className="section-heading"><div><span>DATA STRUCTURES</span><h2>Pick a structure to explore</h2></div><p>Each module is fully interactive</p></div>
        <section className="cards-grid">
        {dataStructures.map((ds) => {
          const Icon = ds.icon;
          return (
            <button
              key={ds.id}
              className="ds-card"
              onClick={() => onSelectDS(ds.id)}
            >
              <span className="card-top"><Icon className="card-icon" size={26} /><span className="card-tag">{ds.tag}</span></span>
              <span><h3 className="card-title">{ds.name}</h3><p>{ds.note}</p></span><ArrowRight className="card-arrow" size={18} />
            </button>
          );
        })}
        </section>
      </main>
      <footer>Built for curious minds · Pick a module and start experimenting</footer>
    </div>
  );
}

export default Home;
