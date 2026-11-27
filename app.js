const byId = id => document.getElementById(id);
const excerpt = (text, max=145) => text.length > max ? text.slice(0,max).trimEnd() + "…" : text;
const card = item => `<article class="destination-card"><a href="destination.html?id=${item.id}"><div class="card-image"><img src="${item.image}" alt="${item.name}" loading="lazy"><span class="card-type">${item.type}</span></div><div class="card-content"><span class="card-region">${item.region}</span><h3>${item.name}</h3><p>${excerpt(item.description)}</p><div class="card-link">Discover this place <span>↗</span></div></div></a></article>`;
function setupListing(){
 const grid=byId('destinationGrid'); if(!grid) return;
 let active='All';
 const search=byId('searchInput');
 function render(){
  const term=search.value.trim().toLowerCase();
  const items=window.DESTINATIONS.filter(d=>{
   const matchesTerm=[d.name,d.region,d.type,d.description].join(' ').toLowerCase().includes(term);
   const matchesFilter=active==='All'||d.type===active||(active==='Culture & History'&&d.type==='Culture & History');
   return matchesTerm&&matchesFilter;
  });
  grid.innerHTML=items.map(card).join('');
  byId('resultCount').textContent=`${items.length} ${items.length===1?'place':'places'}`;
  byId('emptyState').hidden=items.length!==0;
 }
 search.addEventListener('input',render);
 byId('filterPills').addEventListener('click',e=>{
  const btn=e.target.closest('button[data-filter]'); if(!btn)return;
  active=btn.dataset.filter;
  document.querySelectorAll('.filter-pill').forEach(b=>b.classList.toggle('active',b===btn));
  render();
 });
 render();
}
function setupDetail(){
 const root=byId('detailPage'); if(!root)return;
 const params=new URLSearchParams(location.search), item=window.DESTINATIONS.find(d=>d.id===params.get('id'));
 if(!item){root.innerHTML='<div class="not-found"><p class="eyebrow">DESTINATION NOT FOUND</p><h1>Let’s find another place.</h1><a class="gold-button" href="destinations.html">Back to destinations ↗</a></div>';return;}
 document.title=`${item.name} | Yangonpedia Travel`;
 byId('detailCover').style.backgroundImage=`url("${item.image}")`;
 byId('detailEyebrow').textContent=item.eyebrow;
 byId('detailName').textContent=item.name;
 byId('detailTagline').textContent=item.tagline;
 byId('detailHeading').textContent=item.tagline;
 byId('detailDescription').textContent=item.description;
 byId('detailQuote').textContent=item.detail;
 byId('detailMore').textContent=item.id==='ngwe-saung'?'There is no need to fill every hour. Sometimes, the best part of a journey is having nowhere else to be.':'Discover the character of this place at your own pace with Yangonpedia Travel.';
 byId('detailRegion').textContent=item.region;
 byId('detailType').textContent=item.type;
 byId('relatedGrid').innerHTML=window.DESTINATIONS.filter(d=>d.id!==item.id).slice(0,3).map(card).join('');
}
document.querySelector('#menuBtn')?.addEventListener('click',()=>document.querySelector('#mainNav')?.classList.toggle('open'));
byId('year')&&(byId('year').textContent=new Date().getFullYear());
setupListing();setupDetail();
