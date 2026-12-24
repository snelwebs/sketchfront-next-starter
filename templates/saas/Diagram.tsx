import { useId } from 'react';

export default function Diagram({ motif = 0 }: { motif?: number }) {
  const id = useId();
  return (
    <svg className="diagram" aria-hidden="true" viewBox="0 0 480 340" fill="none">
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor="var(--glow)" /><stop offset="1" stopColor="var(--base)" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" strokeOpacity=".4" strokeDasharray="4 5">
        <path d="M0 50l480 240M0 290 480 50M0 170h480M240 0v340" />
        <ellipse cx="240" cy="170" rx="229" ry="107" />
      </g>
      {[2,1,0].map(n => (
        <g key={n} transform={`translate(240 ${115+n*52}) scale(${motif===1?1-n*.18:motif===2?.62+n*.19:1})`}>
          <rect x="-104" y="-104" width="208" height="208" rx="28" transform="scale(1 .52) rotate(45)"
            fill={n===0 ? `url(#${id})` : 'var(--base)'} fillOpacity={n===0?1:.6} stroke="var(--glow)" strokeWidth="2" />
          <path d="M-118 21 0 83l118-62" stroke="var(--glow)" strokeWidth="2" />
        </g>
      ))}
      <g stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        {motif===1 ? <path d="M212 115l18 13 40-28"/> : motif===2 ? <path d="M207 121h15l14-25 12 35 10-18h15"/> :
          <path d="m219 102-23 13 23 13m42-26 23 13-23 13m-13-34-16 42"/>}
      </g>
      <g fill="var(--glow)"><circle cx="43" cy="115" r="5"/><circle cx="437" cy="225" r="5"/></g>
    </svg>
  );
}
