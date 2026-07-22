const guides = window.GAME_GUIDES || [];
const params = new URLSearchParams(location.search);
const selectedSlug = params.get('game') || guides[0]?.slug;
let guide = guides.find(item => item.slug === selectedSlug) || guides[0];
const $ = selector => document.querySelector(selector);
function fillList(selector, items, tag='li'){ const el=$(selector); el.innerHTML=''; items.forEach(item=>{const node=document.createElement(tag);node.textContent=item;el.appendChild(node);}); }
function render(g){
  guide=g; document.title=`${g.title} 가이드 | Game Room`;
  $('#guide-image').src=g.image; $('#guide-image').alt=`${g.title} 대표 이미지`;
  $('#guide-title').textContent=g.title; $('#guide-overview').textContent=g.overview;
  $('#guide-genre').textContent=g.genre; $('#guide-difficulty').textContent=`난이도 · ${g.difficulty}`; $('#guide-players').textContent=g.players; $('#guide-age').textContent=`연령 안내 · ${g.age}`;
  ['#download-link','#download-link-bottom'].forEach(sel=>{const a=$(sel);a.href=g.download;a.textContent=`${g.store}에서 다운로드`;});
  $('#download-title').textContent=g.title;
  fillList('#start-list',g.steps); fillList('#route-list',g.route); fillList('#tip-list',g.tips); fillList('#mistake-list',g.mistakes); fillList('#dlc-list',g.dlc || ['공식 판매 페이지에서 확인']);
  const controls=$('#control-list'); controls.innerHTML=''; g.controls.forEach(text=>{const d=document.createElement('div');d.textContent=text;controls.appendChild(d);});
}
const list=$('#guide-list'); guides.forEach(g=>{const a=document.createElement('a');a.href=`guide.html?game=${encodeURIComponent(g.slug)}`;a.textContent=g.title;list.appendChild(a);});
function toggleList(){list.classList.toggle('open');}
$('#list-toggle').addEventListener('click',toggleList); $('#all-guides').addEventListener('click',toggleList);
document.addEventListener('click',e=>{if(!list.contains(e.target)&&e.target.id!=='list-toggle'&&e.target.id!=='all-guides')list.classList.remove('open');});
render(guide);
