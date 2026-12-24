import { useId } from 'react';

/** A single landscape reframed inside both editor previews. No sample copy or external images. */
export default function Studio() {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg className="studio" viewBox="0 0 660 546" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor="#8476e8" /><stop offset=".36" stopColor="#e9b2e2" />
          <stop offset=".6" stopColor="#ffba99" /><stop offset="1" stopColor="#ffe0ad" />
        </linearGradient>
        <radialGradient id={`${id}-sun`}>
          <stop stopColor="#fffcd6" /><stop offset=".48" stopColor="#ffd991" stopOpacity=".73" />
          <stop offset="1" stopColor="#ffce85" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-lake`} x2="0" y2="1">
          <stop stopColor="#ffd1b9" /><stop offset=".42" stopColor="#e2a2cd" /><stop offset="1" stopColor="#7863bc" />
        </linearGradient>
        <linearGradient id={`${id}-ridge`} x2="0" y2="1">
          <stop stopColor="#6851ac" /><stop offset="1" stopColor="#b17cbe" />
        </linearGradient>
        <linearGradient id={`${id}-haze`}>
          <stop stopColor="#20174c" stopOpacity=".65" /><stop offset=".75" stopColor="#494290" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-desktop`}><rect x="76" y="126" width="510" height="253" rx="8" /></clipPath>
        <clipPath id={`${id}-phone`}><rect x="469" y="264" width="138" height="173" rx="8" /></clipPath>
        <path id={`${id}-fir`} d="M0 0l-4 14 2-1-5 10 4-2-6 12 5-2-8 12 6-2-8 14 12-3v6h4v-6l12 3-8-14 6 2-8-12 5 2-6-12 4 2-5-10 2 1z" />
        <g id={`${id}-valley`}>
          <path fill={paint('sky')} d="M0 0h510v253H0z" />
          <circle cx="337" cy="106" r="127" fill={paint('sun')} />
          <circle cx="337" cy="106" r="39" fill="#fff5c3" />
          <path fill="#ffe1ce" opacity=".58" d="M115 73l51-4q14-7 32-2 17-11 38-3l47 5-81 4zm183 14 46-4q17-7 27-4 18-11 36-4 20-6 33 0l70 5-96 2zm-225-46 50-7q13-9 37-3l30 6z" />
          <path d="M234 69q7 0 9 5 1-6 8-8m-39 18q4 0 6 3 2-4 5-5m43-29q4 0 6 4 2-4 7-5" stroke="#48316c" strokeWidth="1.7" strokeLinecap="round" />
          <path fill="#dc91b4" d="m0 88 95 8 42-5 51 24 26-10 22 10 24-9 7 3 14-5 24 17 10-4 14 10 30-7 26-15 17 7 27-22 81 30v58H0Z" />
          <path fill={paint('ridge')} d="M0 70l36-19 20 17 20 3 37 22 13-7 22 6 28-17 18 12 24 25 11 3 26 19 16-6 47 26 22-4 23-22 10-4 16-17 9 3 60-50 13 10 39-22v126H0Z" />
          <path fill="#f3afbd" d="m176 75 18 12 24 25 11 3 26 19-30-13-24-18 2 6-21-19 3 13-22 12 14-23-23 13zm282-15-60 50 14-4-7 10 27-20-4 13 20-20 1-10 12-5z" />
          <path fill="#5c499a" d="M0 70l47 15 34-7 33 27 43 14 15 11 44 14 23 14 57 8 45-5 28-9 10-13 30-10 10-11 54-19 37-19v93H0Z" />
          <path fill={paint('lake')} d="M0 168h510v85H0z" />
          <path fill="#ffe8be" d="M290 169h91l-63 4 47 3-58 2 37 2-19 1 43 3-67 3 46 2-35 2 47 4-63 3 42 2-66 3 41-6-29-3 31-4-38-3 47-5-23-4 15-2z"/>
          <path fill="#40377c" d="m0 95 60 17 14-5 35 15 31 16 31 6 33 18 31 5 17 6H0zm510 3-49 14-21 20-18 2-22 17-46 17-8 6h164z" />
          <g fill="#292660">
            <path d="M0 99q86 76 170 76l55 15H0zm510 27-53 34-32 6-45 15h130z" />
            {Array.from({ length: 28 }, (_, i) => (
              <use key={i} href={`#${id}-fir`} transform={`translate(${i * 6} ${94+i*2.7+(i*7)%13}) scale(${.91-i*.023})`} />
            ))}
          </g>
          <path fill="#171943" d="M0 161q99 47 148 45l43 13 41 6 18 9 58 19H0zm510-21-99 54-76 21-40 38h215z" />
          <g fill="#171943">
            {Array.from({ length: 25 }, (_, i) => (
              <use key={i} href={`#${id}-fir`} transform={`translate(${510-i*7} ${64+i*6+(11*i)%23}) scale(${1.9-i*.062})`} />
            ))}
            <use href={`#${id}-fir`} transform="translate(50 98) scale(2.1)" />
            <use href={`#${id}-fir`} transform="translate(20 81) scale(2.4)" />
            <use href={`#${id}-fir`} transform="translate(88 155) scale(1.3)" />
          </g>
        </g>
        <g id={`${id}-swatch`}>
          <rect width="109" height="22" rx="5" fill="#f4f4fb" />
          <circle cx="12" cy="11" r="5" fill="#8882ff" />
          <rect x="24" y="9" width="68" height="4" rx="2" fill="#c6c8e4" />
        </g>
        <path id={`${id}-spark`} d="M0-21Q2-2 20 0 2 2 0 21-2 2-20 0-2-2 0-21" />
      </defs>

      <g fill="currentColor">
        <use href={`#${id}-spark`} transform="translate(601 55) scale(1.15)" />
        <use href={`#${id}-spark`} transform="translate(629 88) scale(.53)" />
        <use href={`#${id}-spark`} transform="translate(47 411) scale(.7)" />
      </g>
      <g className="studio-window">
        <rect x="57" y="56" width="546" height="408" rx="22" fill="#ffffff" stroke="#d7d9ee" />
        <path d="M58 103h544" stroke="#e4e6f4" />
        <circle cx="83" cy="80" r="5" fill="#ff907c" /><circle cx="100" cy="80" r="5" fill="#ffcb70" /><circle cx="117" cy="80" r="5" fill="#6ed6b0" />
        <rect x="232" y="69" width="196" height="22" rx="11" fill="#f1f2f9" />
        <path d="M574 73v14m-7-7h14" stroke="#9395ae" strokeWidth="2" strokeLinecap="round" />
        <g clipPath={`url(#${id}-desktop)`}>
          <use href={`#${id}-valley`} x="76" y="126" />
          <rect x="76" y="126" width="510" height="253" fill={paint('haze')} />
        </g>
        <path d="m104 159 10-16 5 8 4-6 9 14z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
        <path d="M418 152h26m17 0h26m17 0h26" stroke="white" strokeWidth="5" opacity=".85" strokeLinecap="round" />
        <g fill="white">
          <rect x="123" y="215" width="165" height="13" rx="5" />
          <rect x="123" y="238" width="118" height="13" rx="5" />
          <rect x="123" y="274" width="147" height="5" rx="2" opacity=".63" />
          <rect x="123" y="285" width="114" height="5" rx="2" opacity=".63" />
          <rect x="123" y="308" width="66" height="22" rx="11" />
        </g>
        <rect x="111" y="203" width="191" height="60" stroke="white" strokeDasharray="4 2" />
        {[111,302].map(x => [203,263].map(y => <rect key={x+y} x={x-3.5} y={y-3.5} width="7" height="7" fill="#fff" stroke="#5543ea" />))}
        {[0,1,2].map(n => (
          <g key={n} transform={`translate(${82+n*127},402)`}>
            <circle cx="15" cy="15" r="15" fill={['#dbd9ff','#fedaca','#b2e9df'][n]}/>
            <path d="M41 10h52m-52 10h64" stroke="#e6e7f2" strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <g className="studio-tool">
        <rect x="16" y="135" width="54" height="198" rx="15" fill="white" stroke="#e5e3f7" />
        <rect x="24" y="144" width="38" height="38" rx="10" fill="currentColor" />
        <path d="m35 154 18 8-7 2-3 8z" fill="white" stroke="white" strokeLinejoin="round" />
        <g stroke="#3b3c5a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <path d="M34 206v-4h18v4m-9-3v16m-4 0h8" />
          <rect x="33" y="243" width="20" height="18" rx="3" /><path d="m34 258 5-5 4 4 5-7 4 4" /><circle cx="39" cy="248" r="1" />
          <path d="m32 294 11-6 11 6-11 6zm0 6 11 6 11-6" />
        </g>
      </g>
      <g className="studio-phone">
        <rect x="457" y="226" width="162" height="284" rx="25" fill="#fff" stroke="#e1e1f3" strokeWidth="2" />
        <rect x="519" y="242" width="38" height="6" rx="3" fill="#d0d1e4" />
        <g clipPath={`url(#${id}-phone)`}>
          <use href={`#${id}-valley`} transform="translate(306 264) scale(.69)" />
        </g>
        <path d="M489 282h12m-12 5h12" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <rect x="485" y="401" width="75" height="7" rx="3" fill="#fff" />
        <rect x="485" y="414" width="51" height="5" rx="2" fill="#fff" />
        <use href={`#${id}-swatch`} x="483" y="449" />
        <rect x="513" y="489" width="50" height="4" rx="2" fill="#82849d" />
      </g>
      <g className="studio-tool" transform="translate(114 437) rotate(-5 108 34)">
        <rect width="215" height="68" rx="16" fill="white" stroke="#e4e3f4" />
        {['#282250','#755bed','#b7abfb','#f6b2c7','#ffcf98'].map((fill,i) => (
          <circle key={fill} cx={33 + i*37} cy="34" r="14" fill={fill} />
        ))}
        <circle cx="70" cy="34" r="17" stroke="#755bed" strokeWidth="1.5" />
      </g>
      <path className="studio-pointer" d="m293 255 40 14-17 7-6 18z" stroke="white" fill="currentColor" strokeLinejoin="round" strokeWidth="3" />
    </svg>
  );
}
