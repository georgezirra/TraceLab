print('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 300">
<defs>
<pattern id="grid" width="90" height="46" patternUnits="userSpaceOnUse"><path d="M0 0L90 46M0 46L90 0" stroke="#afa1ff" opacity=".33" fill="none"/></pattern>
<linearGradient id="edge"><stop stop-color="#211c56"/><stop offset=".52" stop-color="#5442af"/><stop offset=".58" stop-color="#9083f9"/><stop offset=".62" stop-color="#302573"/><stop offset="1" stop-color="#1c1756"/></linearGradient>
<linearGradient id="top" x2="1" y2="1"><stop stop-color="#b8afff"/><stop offset=".45" stop-color="#7361ee"/><stop offset="1" stop-color="#4136a9"/></linearGradient>
<linearGradient id="disk" x2="1" y2=".4"><stop stop-color="#7860ee"/><stop offset=".25" stop-color="#f9faff"/><stop offset=".48" stop-color="#afa3ff"/><stop offset=".75" stop-color="#6041e1"/><stop offset="1" stop-color="#d2d1ff"/></linearGradient>
<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
<rect id="base" x="-150" y="-112" width="300" height="224" rx="24"/>
</defs>
<path fill="url(#grid)" d="M0 0H580V300H0Z"/>''')
for x,y,s in [(120,69,1),(65,185,1),(132,244,1),(516,215,-1),(485,47,-1),(551,125,-1)]:
 print(f'<g transform="translate({x} {y}) scale({s} 1)" stroke="#927cff" fill="none"><path d="M0 0l63 32h55l93 48M22 -9l58 30h45l100 52"/><circle r="4" fill="#8163ff"/><circle cx="22" cy="-9" r="3" fill="white"/></g>')
M='matrix(.81 -.425 .81 .425 303 '
print(f'<use href="#base" transform="{M}188)" fill="#5036cb" opacity=".48" filter="url(#blur)"/>')
for i in range(32,0,-1):
 print(f'<use href="#base" transform="{M}{129+i})" fill="url(#edge)"/>')
print(f'''<g transform="{M}129)">
<use href="#base" fill="url(#top)" stroke="#f9f9ff" stroke-width="3"/>
<rect x="-141" y="-103" width="282" height="206" rx="17" fill="#372789" stroke="#c8bdff" stroke-width="2"/>
<circle cx="-36" r="101" fill="#19154e"/>
<g transform="translate(-36 -3)"><circle r="96" fill="url(#disk)" stroke="white" stroke-width="2"/>
<path fill="white" opacity=".45" d="M0 0L-94 -14A95 95 0 0 1 -68 -66Z M0 0L94 14A95 95 0 0 1 68 66Z"/>
<path fill="#412ad2" opacity=".36" d="M0 0L-24 92A95 95 0 0 1 -76 57Z M0 0L24 -92A95 95 0 0 1 76 -57Z"/>''')
for i in range(34,95,3):print(f'<circle r="{i}" fill="none" stroke="white" opacity=".32" stroke-width=".65"/>')
print('''<circle r="32" fill="#332281"/><circle cy="-4" r="28" fill="url(#disk)" stroke="white"/><circle cy="-4" r="15" fill="#271765"/><circle cy="-6" r="10" fill="url(#top)"/></g>
<path d="M70 -85h55v99L80 7Z" fill="url(#top)"/>
<path d="M104 78L-20 53 91 30Q142 41 104 78" fill="#1a125e"/>
<path d="M104 68L-20 43 91 20Q142 31 104 68" fill="url(#disk)" stroke="#fff" stroke-width="2"/>
<path d="M22 43L70 33V53Z" fill="#42349e"/>
<circle cx="98" cy="44" r="17" fill="#4937a5" stroke="white"/><circle cx="98" cy="42" r="10" fill="url(#disk)"/>''')
for x in [-135,135]:
 for y in [-96,96]:print(f'<circle cx="{x}" cy="{y}" r="6" fill="#281869" stroke="#bcb2ff"/><path d="M{x-3} {y}h6" stroke="white"/>')
print('</g>')
for i in range(14):print(f'<path d="M{158+i*6} {201+i*3.15}v12" stroke="#b3aaff" stroke-width="3"/>')
print('</svg>')
