import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Pause, Play, RotateCcw, Shuffle, SkipBack, SkipForward } from 'lucide-react';
import './Visualizer.css';

type Algorithm = 'bubble' | 'selection' | 'insertion';
type Frame = { values:number[]; active:number[]; sorted:number[]; comparisons:number; swaps:number; note:string };
const randomValues = () => Array.from({length:10}, () => Math.floor(Math.random()*80)+15);

function makeFrames(source:number[], algorithm:Algorithm):Frame[]{
  const a=[...source], frames:Frame[]=[]; let comparisons=0, swaps=0;
  const snap=(active:number[],sorted:number[],note:string)=>frames.push({values:[...a],active,sorted,comparisons,swaps,note});
  snap([],[],'Ready — press play or step forward.');
  if(algorithm==='bubble') for(let end=a.length-1;end>0;end--) for(let i=0;i<end;i++){comparisons++;snap([i,i+1],Array.from({length:a.length-1-end},(_,k)=>a.length-1-k),`Compare ${a[i]} and ${a[i+1]}`);if(a[i]>a[i+1]){[a[i],a[i+1]]=[a[i+1],a[i]];swaps++;snap([i,i+1],[],`Swap — ${a[i]} moves left`);}}
  if(algorithm==='selection') for(let i=0;i<a.length-1;i++){let min=i;for(let j=i+1;j<a.length;j++){comparisons++;snap([min,j],Array.from({length:i},(_,k)=>k),`Scan for the smallest value`);if(a[j]<a[min])min=j;}if(min!==i){[a[i],a[min]]=[a[min],a[i]];swaps++;snap([i,min],[],`Place ${a[i]} at index ${i}`);}}
  if(algorithm==='insertion') for(let i=1;i<a.length;i++){let j=i;while(j>0){comparisons++;snap([j-1,j],Array.from({length:i},(_,k)=>k),`Insert ${a[j]} into the sorted side`);if(a[j-1]<=a[j])break;[a[j-1],a[j]]=[a[j],a[j-1]];swaps++;j--;snap([j,j+1],[],`Shift larger value right`);}}
  snap([],a.map((_,i)=>i),'Sorted! Every value is in place.'); return frames;
}

export default function SortingVisualizer({onBack}:{onBack:()=>void}){
  const [algorithm,setAlgorithm]=useState<Algorithm>('bubble'),[values,setValues]=useState(randomValues),[step,setStep]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(500);
  const frames=useMemo(()=>makeFrames(values,algorithm),[values,algorithm]); const frame=frames[Math.min(step,frames.length-1)];
  useEffect(()=>{if(!playing)return; if(step>=frames.length-1){setPlaying(false);return;} const id=setTimeout(()=>setStep(s=>s+1),speed);return()=>clearTimeout(id)},[playing,step,frames.length,speed]);
  const reset=(next?:Algorithm)=>{if(next)setAlgorithm(next);setStep(0);setPlaying(false)};
  return <div className="lab-page"><header className="lab-header"><button className="icon-btn" onClick={onBack}><ArrowLeft size={18}/> All modules</button><div><span className="lab-kicker">ALGORITHM LAB</span><h1>Sorting Visualizer</h1></div><span className="complexity">{algorithm==='bubble'?'O(n²)':algorithm==='selection'?'O(n²)':'O(n²)'}</span></header>
    <div className="lab-toolbar"><div className="segmented">{(['bubble','selection','insertion'] as Algorithm[]).map(a=><button className={algorithm===a?'active':''} onClick={()=>reset(a)} key={a}>{a[0].toUpperCase()+a.slice(1)}</button>)}</div><button className="tool-btn" onClick={()=>{setValues(randomValues());reset()}}><Shuffle size={16}/> Shuffle</button></div>
    <main className="lab-layout"><section className="canvas-card"><div className="narration"><span className="pulse-dot"/>{frame.note}</div><div className="bars">{frame.values.map((v,i)=><div className={`bar-wrap ${frame.active.includes(i)?'active':''} ${frame.sorted.includes(i)?'sorted':''}`} key={i}><span>{v}</span><div className="bar" style={{height:`${v*3}px`}}/><small>{i}</small></div>)}</div><div className="legend"><span><i className="sky"/>Comparing</span><span><i className="green"/>Sorted</span><span><i/>Unsorted</span></div></section>
      <aside className="inspector"><div className="metric-grid"><div><small>Comparisons</small><strong>{frame.comparisons}</strong></div><div><small>Swaps</small><strong>{frame.swaps}</strong></div></div><h3>How it works</h3><p>{algorithm==='bubble'?'Compare neighbors and bubble the largest value to the end.':algorithm==='selection'?'Find the smallest remaining value and place it at the front.':'Grow a sorted section by inserting each new value into position.'}</p><h3>Pseudocode</h3><pre>{algorithm==='bubble'?'for end = n-1 to 1\n  for i = 0 to end-1\n    if a[i] > a[i+1]\n      swap(a[i], a[i+1])':algorithm==='selection'?'for i = 0 to n-2\n  min = i\n  scan the remaining items\n  swap(a[i], a[min])':'for i = 1 to n-1\n  while a[i-1] > a[i]\n    swap adjacent items\n    move left'}</pre></aside></main>
    <footer className="playback"><button onClick={()=>setStep(Math.max(0,step-1))}><SkipBack/></button><button className="play" onClick={()=>setPlaying(p=>!p)}>{playing?<Pause/>:<Play fill="currentColor"/>}</button><button onClick={()=>setStep(Math.min(frames.length-1,step+1))}><SkipForward/></button><button onClick={()=>reset()}><RotateCcw/></button><div className="progress"><span style={{width:`${step/(frames.length-1)*100}%`}}/></div><small>Step {step} / {frames.length-1}</small><select value={speed} onChange={e=>setSpeed(Number(e.target.value))}><option value="900">0.5×</option><option value="500">1×</option><option value="220">2×</option></select></footer></div>
}
