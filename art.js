/* Original vector category illustrations. Replace with approved product photography when available. */
const productArt = (() => {
 const shapes = {
 Hoodies: (c) => `<path d="M135 67 Q140 25 180 22 Q220 25 225 67 L255 80 Q267 86 274 109 L300 231 263 242 239 157 241 263 Q180 275 119 263 L121 157 97 242 60 231 86 109 Q93 86 105 80Z" fill="url(#FAB)"/>
 <path d="M135 67 Q146 34 180 33 Q213 34 225 67 Q207 87 180 92 Q151 87 135 67Z" fill="url(#DARK)"/>
 <path d="M145 65 Q157 43 180 43 Q204 43 215 65 L180 85Z" fill="#241320" opacity=".63"/>
 <path d="M135 67 Q149 89 180 96 Q211 89 225 67 M121 157 L126 104 M239 157 L234 104 M88 112 L102 125 M272 112 L258 125" fill="none" stroke="SEAM" stroke-width="2" opacity=".65"/>
 <path d="M60 225 L97 234 94 247 57 237Z M263 234 L300 225 303 237 266 247Z M119 251 Q180 264 241 251 L241 267 Q180 280 119 267Z" fill="url(#DARK)"/>
 <path d="M145 191 Q180 185 215 191 L228 226 Q180 239 132 226Z" fill="url(#FAB)" stroke="SEAM" stroke-width="1.5"/>
 <path d="M145 192 L135 219 M215 192 L225 219 M169 91 Q164 119 168 139 M191 91 Q197 118 192 145" fill="none" stroke="SEAM" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M165 140 l6 0 M189 146 l6 0" stroke="#d0b8ae" stroke-width="3" stroke-linecap="round"/>
 <path d="M124 130 Q134 161 128 184 M235 126 Q227 151 234 177 M101 131 L86 207 M258 134 L277 211" fill="none" stroke="#fff" stroke-width="3" opacity=".12"/> `,
 Sneakers: () => `<g transform="translate(4 4) rotate(-12 180 150)"><path d="M50 169 Q57 155 78 145 L107 87 136 90 153 116 176 119 202 143 250 153 Q280 160 295 180 L292 200 Q231 216 161 209 L62 200 Q45 194 50 169Z" fill="url(#FAB)"/>
 <path d="M48 183 Q104 192 158 193 Q239 202 296 180 L298 196 Q266 218 169 215 L65 205 Q46 202 48 183Z" fill="#e7dcc9" stroke="#9b8b7f" stroke-width="1.5"/>
 <path d="M65 157 L95 147 117 104 133 112 145 142 110 172Z" fill="url(#DARK)"/>
 <path d="M133 163 Q166 154 205 143 Q174 177 139 179Z" fill="#f5e8d7" opacity=".9"/>
 <path d="M158 122 L143 137 M170 130 L153 145 M180 139 L167 151 M191 147 L179 159" stroke="#f0e1d1" stroke-width="5" stroke-linecap="round"/>
 <path d="M77 150 L89 172 110 178 M211 155 Q240 160 252 178 M60 196 Q157 210 280 198" fill="none" stroke="SEAM" stroke-width="2" opacity=".6"/></g>`,
 Jeans: () => `<path d="M119 35 Q180 43 241 35 L247 86 230 267 185 270 179 137 164 270 119 267 111 86Z" fill="url(#FAB)"/>
 <path d="M119 35 Q180 43 241 35 L243 54 Q180 62 117 54Z" fill="url(#DARK)"/>
 <path d="M119 59 Q136 91 156 72 M240 59 Q224 91 204 72 M179 59 L179 137 M188 62 L188 97 Q186 104 180 106 M122 64 L126 251 M236 65 L220 253 M119 256 L164 259 M185 259 L230 256" stroke="SEAM" stroke-width="2" fill="none"/>
 <path d="M138 37 l-2 19 M218 37 l2 19 M160 41 l-1 16 M200 41 l1 16" stroke="SEAM" stroke-width="4"/><circle cx="181" cy="49" r="3" fill="#c4b09a"/>
 <path d="M141 113 L157 116 M137 120 L159 123 M199 177 L218 173 M198 184 L218 180" stroke="#e4d8c2" stroke-width="2" opacity=".5"/>`,
 Shirts: () => `<path d="M140 48 Q180 61 220 48 L265 66 301 123 258 148 237 116 242 255 Q180 267 118 255 L123 116 102 148 59 123 95 66Z" fill="url(#FAB)"/>
 <path d="M140 48 Q180 61 220 48 Q212 80 180 82 Q148 80 140 48Z" fill="url(#DARK)"/>
 <path d="M145 50 Q180 62 215 50 Q206 72 180 73 Q154 72 145 50Z" fill="#392831" opacity=".5"/>
 <path d="M60 116 L106 141 M254 141 L300 116 M119 247 Q180 258 241 247 M123 116 L128 91 M237 116 L232 91" stroke="SEAM" stroke-width="2" fill="none"/>
 <path d="M158 118 Q180 107 202 118 L195 129 Q180 123 165 129Z" fill="SEAM" opacity=".65"/> `,
 Caps: () => `<path d="M82 173 Q78 92 139 67 Q171 50 202 68 Q259 87 269 157 L260 180 145 195Z" fill="url(#FAB)"/>
 <path d="M83 169 Q161 154 262 157 Q295 163 303 187 Q273 208 225 215 Q174 211 119 188Z" fill="url(#DARK)"/>
 <path d="M88 164 Q164 147 263 156 M143 68 Q119 100 123 154 M177 61 Q199 91 199 154 M203 69 Q244 96 250 148 M130 191 Q212 218 285 190" stroke="SEAM" stroke-width="2" fill="none" opacity=".7"/>
 <ellipse cx="175" cy="60" rx="10" ry="4" fill="url(#DARK)"/><path d="M152 105 l16 -12 13 13 -15 12Z" fill="none" stroke="SEAM" stroke-width="3"/>`,
 Slippers: () => `<g transform="rotate(-25 180 150)"><path d="M99 54 Q125 44 141 62 Q151 80 147 122 L141 232 Q135 259 108 258 Q83 255 81 232 L80 104 Q79 65 99 54Z" fill="url(#DARK)"/>
 <path d="M91 92 Q113 83 145 96 L145 148 Q113 135 84 147Z" fill="url(#FAB)"/><path d="M90 103 Q113 95 144 108 M88 115 Q114 107 144 120 M87 128 Q115 119 144 132" stroke="#e9dfcd" stroke-width="5" fill="none"/>
 <path d="M204 65 Q232 56 248 76 Q259 93 254 134 L249 238 Q245 266 218 268 Q190 266 188 239 L185 116 Q183 76 204 65Z" fill="url(#DARK)"/>
 <path d="M187 106 Q215 97 255 111 L253 161 Q220 148 187 161Z" fill="url(#FAB)"/><path d="M188 117 Q218 108 254 122 M188 130 Q217 120 254 135 M188 143 Q219 133 253 148" stroke="#e9dfcd" stroke-width="5" fill="none"/></g>`,
 Bags: () => `<path d="M115 113 Q110 45 180 43 Q250 45 245 113" fill="none" stroke="SEAM" stroke-width="13"/><path d="M115 113 Q110 45 180 43 Q250 45 245 113" fill="none" stroke="url(#DARK)" stroke-width="8"/>
 <path d="M98 101 Q180 90 262 101 L276 242 Q180 260 84 242Z" fill="url(#FAB)"/><path d="M99 108 Q180 122 261 108 M94 230 Q180 245 266 230" stroke="SEAM" stroke-width="2" fill="none"/><rect x="164" y="126" width="32" height="21" rx="4" fill="url(#DARK)" stroke="SEAM"/>`,
 Watches: () => `<g transform="rotate(18 180 150)"><path d="M154 24 Q180 18 206 24 L201 113 202 189 208 273 Q180 282 152 273 L158 189 159 113Z" fill="url(#FAB)"/>
 <path d="M160 28 L164 98 M200 28 L196 98 M163 207 L159 267 M197 207 L201 267" stroke="SEAM" stroke-width="2" fill="none"/>
 <circle cx="180" cy="150" r="60" fill="#b8a389"/><circle cx="180" cy="150" r="54" fill="url(#DARK)"/><circle cx="180" cy="150" r="47" fill="none" stroke="SEAM" stroke-width="2" stroke-dasharray="2 8"/>
 <path d="M180 118 V150 L204 164" stroke="#e9dfcd" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="180" cy="150" r="4" fill="#e9dfcd"/></g>`,
 Spectacles: () => `<g transform="rotate(-8 180 150)"><path d="M54 134 L85 86 109 85 M306 134 L275 86 251 85" stroke="SEAM" stroke-width="8" fill="none" stroke-linecap="round"/>
 <path d="M49 132 Q103 112 161 133 L173 140 Q180 134 187 140 L199 133 Q257 112 311 132 L309 145 299 150 Q295 204 247 207 Q202 209 195 157 Q180 146 165 157 Q158 209 113 207 Q65 204 61 150 L51 145Z" fill="url(#FAB)"/>
 <path d="M73 145 Q110 131 153 146 Q155 189 119 195 Q81 194 73 145Z M207 146 Q250 131 287 145 Q279 194 241 195 Q205 189 207 146Z" fill="url(#DARK)"/>
 <path d="M85 153 L110 141 M220 153 L245 141" stroke="#fff" stroke-width="4" opacity=".2"/></g>`
 };
 let n=0;
 return (type, color='#79304c')=>{
 const id='art'+(++n), light=shade(color,1.55), dark=shade(color,.48), seam=shade(color,1.8);
 const body=(shapes[type]||shapes.Hoodies)().replaceAll('url(#FAB)',`url(#${id}f)`).replaceAll('url(#DARK)',`url(#${id}d)`).replaceAll('SEAM',seam);
 return `<svg viewBox="0 0 360 300" role="img" aria-label="${type} illustration" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset=".38" stop-color="${color}"/><stop offset=".7" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="${id}d" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>${body}</svg>`;
 };
 function shade(hex,k){let a=hex.replace('#','').match(/../g).map(v=>Math.max(0,Math.min(255,Math.round(parseInt(v,16)*k))).toString(16).padStart(2,'0'));return '#'+a.join('')}
})();
