const games = [
  {
    "slug": "ultrakill",
    "title": "ULTRAKILL",
    "genre": "FPS · ACTION",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1229490/header.jpg",
    "description": "빠른 이동과 무기 교체, 스타일 점수, 적의 피로 체력을 회복하는 공격적인 전투가 핵심인 초고속 FPS입니다."
  },
  {
    "slug": "minecraft",
    "title": "MINECRAFT",
    "genre": "SANDBOX · SURVIVAL",
    "image": "assets/minecraft.png",
    "description": "블록을 채집하고 도구와 건축물을 제작하며, 탐험과 생존을 자유롭게 즐기는 샌드박스 게임입니다."
  },
  {
    "slug": "elden-ring",
    "title": "ELDEN RING",
    "genre": "ACTION RPG · OPEN WORLD",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    "description": "넓은 오픈월드를 탐험하며 보스와 전투하고 캐릭터 빌드를 성장시키는 액션 RPG입니다. 막힌 구간은 다른 지역 탐험과 장비 강화로 우회할 수 있습니다."
  },
  {
    "slug": "miside",
    "title": "MISIDE",
    "genre": "HORROR · ADVENTURE",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/2527500/header.jpg",
    "description": "게임 속 세계로 들어간 주인공이 여러 모습의 미타를 만나며 탈출 방법을 찾는 심리 호러 어드벤처입니다."
  },
  {
    "slug": "sani-yangs-laboratory",
    "title": "사니양 연구실",
    "genre": "VISUAL NOVEL · DATING SIM",
    "image": "https://cdn.cloudflare.steamstatic.com/steam/apps/3464370/header.jpg",
    "description": "수인 세계의 연구소에서 인물들과 관계를 쌓고 연구소의 비밀을 파헤치는 풀보이스 비주얼 노벨입니다. 선택에 따라 관계와 결말이 달라집니다."
  }
];
const allGames = [
  {
    "slug": "ultrakill",
    "title": "ULTRAKILL"
  },
  {
    "slug": "minecraft",
    "title": "MINECRAFT"
  },
  {
    "slug": "limbus",
    "title": "LIMBUS COMPANY"
  },
  {
    "slug": "rhythia",
    "title": "RHYTHIA"
  },
  {
    "slug": "vrchat",
    "title": "VRCHAT"
  },
  {
    "slug": "adofai",
    "title": "A DANCE OF FIRE AND ICE"
  },
  {
    "slug": "tarkov",
    "title": "ESCAPE FROM TARKOV"
  },
  {
    "slug": "zomboid",
    "title": "PROJECT ZOMBOID"
  },
  {
    "slug": "warthunder",
    "title": "WAR THUNDER"
  },
  {
    "slug": "geometrydash",
    "title": "GEOMETRY DASH"
  },
  {
    "slug": "pragmata",
    "title": "PRAGMATA"
  },
  {
    "slug": "miside",
    "title": "MISIDE"
  },
  {
    "slug": "detroit",
    "title": "DETROIT: BECOME HUMAN"
  },
  {
    "slug": "ready-or-not",
    "title": "READY OR NOT"
  },
  {
    "slug": "doom-eternal",
    "title": "DOOM ETERNAL"
  },
  {
    "slug": "elden-ring",
    "title": "ELDEN RING"
  },
  {
    "slug": "hollow-knight",
    "title": "HOLLOW KNIGHT"
  },
  {
    "slug": "hades",
    "title": "HADES"
  },
  {
    "slug": "phasmophobia",
    "title": "PHASMOPHOBIA"
  },
  {
    "slug": "lethal-company",
    "title": "LETHAL COMPANY"
  },
  {
    "slug": "portal-2",
    "title": "PORTAL 2"
  },
  {
    "slug": "sons-of-the-forest",
    "title": "SONS OF THE FOREST"
  },
  {
    "slug": "factorio",
    "title": "FACTORIO"
  },
  {
    "slug": "satisfactory",
    "title": "SATISFACTORY"
  },
  {
    "slug": "beat-saber",
    "title": "BEAT SABER"
  },
  {
    "slug": "osu",
    "title": "OSU!"
  },
  {
    "slug": "monster-hunter-wilds",
    "title": "MONSTER HUNTER WILDS"
  },
  {
    "slug": "cyberpunk-2077",
    "title": "CYBERPUNK 2077"
  },
  {
    "slug": "sani-yangs-laboratory",
    "title": "사니양 연구실"
  }
];

const heroImage = document.querySelector('#hero-image');
const heroTitle = document.querySelector('#hero-title');
const heroDescription = document.querySelector('#hero-description');
const statusTitle = document.querySelector('#status-title');
const statusGenre = document.querySelector('#status-genre');
const footerGenre = document.querySelector('#footer-genre');
const currentIndex = document.querySelector('#current-index');
const totalCount = document.querySelector('#total-count');
const progressBar = document.querySelector('#progress-bar');
const gameTrack = document.querySelector('#game-track');
const gameMenu = document.querySelector('.game-menu');
const menuWrap = document.querySelector('.menu-wrap');
const menuButton = document.querySelector('.game-list-button');
let activeIndex = 0;
let autoTimer;
totalCount.textContent = String(games.length).padStart(2,'0');
function openGuide(index = activeIndex){ window.location.href = `guide.html?game=${encodeURIComponent(games[index].slug)}`; }
games.forEach((game,index)=>{
  const card=document.createElement('button'); card.type='button'; card.className='game-card';
  card.innerHTML=`<span class="number">${String(index+1).padStart(2,'0')}</span><span class="title">${game.title}</span><span class="genre">${game.genre}</span>`;
  card.addEventListener('click',()=>selectGame(index,true)); card.addEventListener('dblclick',()=>openGuide(index)); gameTrack.appendChild(card);
});
allGames.forEach(game=>{ const item=document.createElement('button'); item.type='button'; item.className='menu-item'; item.textContent=game.title; item.addEventListener('click',()=>{location.href=`guide.html?game=${encodeURIComponent(game.slug)}`}); gameMenu.appendChild(item); });
const cards=[...document.querySelectorAll('.game-card')];
function selectGame(index,userTriggered=false){
  activeIndex=(index+games.length)%games.length; const game=games[activeIndex]; heroImage.classList.add('swap');
  setTimeout(()=>{heroImage.src=game.image;heroImage.onload=()=>heroImage.classList.remove('swap');heroImage.alt=`${game.title} 대표 이미지`;},140);
  heroTitle.textContent=game.title; heroDescription.textContent=game.description; statusTitle.textContent=game.title; statusGenre.textContent=game.genre; footerGenre.textContent=game.genre;
  currentIndex.textContent=String(activeIndex+1).padStart(2,'0'); progressBar.style.width=`${((activeIndex+1)/games.length)*100}%`;
  cards.forEach((card,i)=>card.classList.toggle('active',i===activeIndex)); cards[activeIndex].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'}); if(userTriggered) restartAuto();
}
function restartAuto(){clearInterval(autoTimer);autoTimer=setInterval(()=>selectGame(activeIndex+1),6500)}
document.querySelector('#prev-button').addEventListener('click',()=>selectGame(activeIndex-1,true));
document.querySelector('#next-button').addEventListener('click',()=>selectGame(activeIndex+1,true));
document.querySelector('[data-action="featured"]').addEventListener('click',()=>selectGame(0,true));
document.querySelector('.primary-button').addEventListener('click',()=>openGuide());
document.querySelector('#sound-toggle').addEventListener('click',e=>{e.currentTarget.textContent=e.currentTarget.textContent==='SOUND OFF'?'SOUND ON':'SOUND OFF'});
menuButton.addEventListener('click',()=>{const isOpen=menuWrap.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen))});
document.addEventListener('click',e=>{if(!menuWrap.contains(e.target)){menuWrap.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')selectGame(activeIndex-1,true);if(e.key==='ArrowRight')selectGame(activeIndex+1,true);if(e.key==='Escape'){menuWrap.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}});
selectGame(0);restartAuto();
