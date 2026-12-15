const lot=document.querySelector('.lot'), start=[true,false,true,false];
const colors=['#e9f2f8','#ffbe49','#50b0ed','#ef7554'];
colors.forEach((c,i)=>{
 const b=document.createElement('button');
 b.className='bay';
 b.innerHTML=`<span class="open"><b>P</b>Open</span>
 <svg viewBox="0 0 100 190" aria-hidden="true">
 <defs><linearGradient id="paint${i}"><stop stop-color="#000" stop-opacity=".48"/><stop offset=".08" stop-color="white" stop-opacity=".45"/><stop offset=".22" stop-color="white" stop-opacity="0"/><stop offset=".71" stop-color="white" stop-opacity=".19"/><stop offset=".91" stop-color="black" stop-opacity=".2"/><stop offset="1" stop-color="black" stop-opacity=".52"/></linearGradient>
 <linearGradient id="glass${i}" x2=".4" y2="1"><stop stop-color="#475968"/><stop offset=".48" stop-color="#17262e"/><stop offset="1" stop-color="#09151c"/></linearGradient></defs>
 <g fill="${c}" stroke="#051e2e" stroke-width="1">
 <path d="M12 65Q-3 62 1 71L14 76H86L99 71Q103 62 88 65Z"/>
 <path id="body${i}" d="M9 34Q10 9 20 6Q50 -3 80 6Q90 9 91 34V166Q91 184 78 186Q50 191 22 186Q9 184 9 166Z"/>
 <use href="#body${i}" fill="url(#paint${i})"/>
 <path d="M21 40L17 21Q50 13 83 21L79 40" fill="none" opacity=".27"/>
 <path fill="white" d="M14 22Q15 8 32 8L26 16ZM86 22Q85 8 68 8L74 16Z"/>
 <path fill="url(#glass${i})" d="M15 53Q50 35 85 53L77 83Q50 77 23 83ZM15 66L21 87V134L15 149ZM85 66L79 87V134L85 149ZM23 137Q50 141 77 137L83 159Q50 169 17 159Z"/>
 <path d="M15 105H21M79 105H85M26 88V130M74 88V130" opacity=".3"/>
 <path d="M13 168L32 175V182L15 178ZM87 168L68 175V182L85 178Z" fill="#ff413d"/>
 <path d="M37 182H63" stroke-width="4"/></g></svg>
 <span class="id">A${i+1}</span>`;
 b.onclick=()=>{setBay(b,i,b.getAttribute('aria-pressed')!=='true');update()};
 lot.append(b)
});
function setBay(b,i,full){b.setAttribute('aria-pressed',full);b.setAttribute('aria-label','A'+(i+1)+(full?', taken. Remove car':', open. Park car'))}
function update(){const n=lot.querySelectorAll('[aria-pressed=false]').length;document.querySelector('#count').textContent=n+' of 4'}
function restore(){start.forEach((v,i)=>setBay(lot.children[i],i,v));update()}
document.querySelector('#reset').onclick=restore;
restore();
