/* Editorial showcase uses the same published catalog as the storefront. */
(() => {
 const preview=document.querySelector('#showcase-preview'),cover=document.querySelector('#shop-cover-art');
 if(!preview&&!cover)return;
 const sections=document.querySelector('#showcase-sections'),pills=document.querySelector('#section-pills');
 const colors=['#843552','#62796e','#435d80','#a78e73','#55514e','#4a4647','#8a5b40','#5c5150','#55453e'];
 const groups=StoreBackend.categories;
 function art(type,index){const box=document.createElement('div');box.innerHTML=productArt(type,colors[index%colors.length]);return box;}
 function photo(path,alt){const img=document.createElement('img');img.src=StoreBackend.publicUrl(path);img.alt=alt;img.loading='lazy';return img;}
 function coverArt(products){
  if(preview){
   preview.replaceChildren();
   if(products&&products.length){for(const p of products.slice(0,2))preview.append(photo(p.imagePath,p.name));}
   else {preview.append(art('Hoodies',0),art('Sneakers',1));}
  }
  if(cover){cover.replaceChildren();if(products&&products.length){const img=photo(products[0].imagePath,products[0].name);img.loading='eager';cover.append(img);}else cover.append(art('Hoodies',0).firstElementChild);}
 }
 function renderSections(products,illustrations=false){
  if(!sections)return;
  sections.replaceChildren();pills.replaceChildren();
  const visible=illustrations?groups:groups.filter(g=>products.some(p=>p.category===g));
  if(!visible.length){const p=document.createElement('p');p.className='catalog-message';p.textContent='The showcase is being prepared. Check back soon.';sections.append(p);return;}
  for(const group of visible){
   const index=groups.indexOf(group),id='section-'+group.toLowerCase();
   const pill=document.createElement('a');pill.href='#'+id;pill.textContent=group;pills.append(pill);
   const section=document.createElement('section');section.className='showcase-group';section.id=id;
   const heading=document.createElement('h3');heading.textContent=group;section.append(heading);
   const grid=document.createElement('div');grid.className='showcase-grid';
   const items=illustrations?[{name:group,category:group}]:products.filter(p=>p.category===group);
   for(const p of items){
    const tile=document.createElement('article');tile.className='showcase-tile';
    const visual=document.createElement('div');visual.className='tile-art';
    visual.append(illustrations?art(group,index).firstElementChild:photo(p.imagePath,p.name));tile.append(visual);
    const title=document.createElement('h4');title.textContent=p.name;tile.append(title);
    if(!illustrations){
     const price=document.createElement('p');price.className='tile-price';price.textContent=StorePricing.format(p.priceMinor);tile.append(price);
     const sizes=StoreSizes.normalize(p.sizes);if(sizes.length){const line=document.createElement('p');line.textContent='Sizes: '+sizes.join(', ');tile.append(line);}
     const stock=document.createElement('p');stock.textContent=({in_stock:'In stock',out_of_stock:'Out of stock',coming_soon:'New stock arriving'})[p.stock||'in_stock']||'In stock';if(p.stock==='coming_soon'&&p.arrival)stock.textContent+=' · '+p.arrival;tile.append(stock);
     if(p.description){const description=document.createElement('p');description.textContent=p.description;tile.append(description);}
    }
    grid.append(tile);
   }
   section.append(grid);
   const link=document.createElement('a');link.className='text-link showcase-action';link.href=illustrations?'index.html#shop':'index.html?section='+encodeURIComponent(group)+'#shop';link.textContent='Browse '+group+' →';section.append(link);sections.append(section);
  }
 }
 coverArt(null);
 if(!StoreBackend.configured){renderSections([],true);return;}
 if(sections){const loading=document.createElement('p');loading.className='catalog-message';loading.textContent='Loading the showcase…';sections.append(loading);}
 StoreBackend.read('catalog.json',[]).then(data=>{
  const products=Array.isArray(data)?data.filter(p=>p&&typeof p.name==='string'&&typeof p.imagePath==='string'&&groups.includes(p.category)):[];
  coverArt(products);renderSections(products);
 }).catch(()=>{if(sections){sections.replaceChildren();const p=document.createElement('p');p.textContent='The showcase could not be loaded. Please refresh to try again.';sections.append(p);}});
})();
