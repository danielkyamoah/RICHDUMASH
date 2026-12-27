/* Connect the existing storefront to the published Supabase catalog. */
if (StoreBackend.configured) {
  const illustratedFeatures = [...categories];
  let publishedFeatures = [];
  renderFeature = function () {
    if(!document.querySelector('#hero-product'))return;
    const list = publishedFeatures.length ? publishedFeatures : illustratedFeatures.filter(c => features.includes(c.name));
    const c = list[featured % list.length];
    const target = document.querySelector('#hero-product');
    target.replaceChildren();
    const frame = document.createElement('div');frame.className='enter';frame.style.cssText='width:100%;height:100%';
    if(c.imagePath){
      const img=document.createElement('img');img.src=StoreBackend.publicUrl(c.imagePath);img.alt=c.name;
      img.style.cssText='width:100%;height:100%;object-fit:contain;border-radius:12px';frame.append(img);
    } else {frame.innerHTML=productArt(c.name,c.color);}
    target.append(frame);
    document.querySelector('#feature-name').textContent=c.name;
    document.querySelector('.art-top span:last-child').textContent=String(featured+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0');
    document.querySelector('#prev').disabled=list.length<2;document.querySelector('#next').disabled=list.length<2;
  };
  let loading=false;
  const loadCatalog=async (quiet=false) => {
    if(loading)return;
    loading=true;
    const grid = document.querySelector('#product-grid');
    if(!quiet)grid.innerHTML = '<p class="catalog-message">Loading the collection…</p>';
    try {
      const data = await StoreBackend.read('catalog.json', []);
      if (!Array.isArray(data)) throw new Error('Invalid catalog.');
      const products = data.filter(p => p && typeof p.name === 'string' && typeof p.imagePath === 'string' && StoreBackend.categories.includes(p.category));
      categories.splice(0, categories.length, ...products.map(p => ({
        name:p.name, group:p.category, artType:p.category, imagePath:p.imagePath, description:p.description || '',
        stock:['in_stock','out_of_stock','coming_soon'].includes(p.stock)?p.stock:'in_stock', arrival:p.arrival||'', priceMinor:p.priceMinor,
        sizes:StoreSizes.clothing.includes(p.category)?StoreSizes.normalize(p.sizes):[]
      })));
      publishedFeatures = categories.slice(0,3);
      if(publishedFeatures.length) features.splice(0,features.length,...publishedFeatures.map(p=>p.name));
      else features.splice(0,features.length,'Hoodies','Sneakers','Jeans');
      featured=0;renderFeature();
      // Restore only items that still exist in the published catalog.
      try {
        const saved = JSON.parse(localStorage.getItem('richdumash-bag') || '{}');
        bag = {};
        for (const [key,value] of Object.entries(saved)) {
          const variant=StoreSizes.decode(key),p=categories.find(item=>item.name===variant.name),q=Number(value);
          if(p&&p.stock!=='out_of_stock'&&(!p.sizes.length||p.sizes.includes(variant.size))&&Number.isInteger(q)&&q>0&&q<=99)bag[key]=q;
        }
      } catch (e) { bag = {}; }
      const section=new URLSearchParams(location.search).get('section');
      if(!quiet)selected = StoreBackend.categories.includes(section)?section:'All';
      renderFilters(); renderGrid(); updateCount();
    } catch (error) {
      if(!quiet){const message=document.createElement('p');message.className='catalog-message';message.textContent='The collection could not be loaded. '+(error.message||'Please refresh to try again.');grid.replaceChildren(message);}
    } finally {loading=false;}
  };
  loadCatalog();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadCatalog(true)});
  window.addEventListener('pageshow',event=>{if(event.persisted)loadCatalog(true)});
  renderFilters = function () {
    document.querySelector('#filters').innerHTML = ['All',...StoreBackend.categories].map(g =>
      '<button class="filter '+(g===selected?'active':'')+'" aria-pressed="'+(g===selected)+'" data-filter="'+g+'">'+g+'</button>').join('');
  };
  renderGrid = function () {
    const grid = document.querySelector('#product-grid');
    grid.replaceChildren();
    const matches = categories.filter(c => selected === 'All' || c.group === selected);
    const list = document.body.dataset.page==='home'?matches.slice(0,4):matches;
    if (!list.length) { const p=document.createElement('p');p.className='catalog-message';p.textContent='No products in this section yet.';grid.append(p);return; }
    for (const c of list) {
      const card=document.createElement('article');card.className='product-card enter';
      const picture=document.createElement('div');picture.className='product-image photo-product';
      const img=document.createElement('img');img.src=StoreBackend.publicUrl(c.imagePath);img.alt=c.name;img.loading='lazy';picture.append(img);
      img.addEventListener('error',()=>{img.hidden=true;const notice=document.createElement('span');notice.className='photo-unavailable';notice.textContent='Photo unavailable';picture.append(notice);},{once:true});
      const badge=document.createElement('span');badge.className='stock-badge '+c.stock;
      badge.textContent=({in_stock:'In stock',out_of_stock:'Out of stock',coming_soon:'New stock arriving'})[c.stock];
      picture.append(badge);
      const info=document.createElement('div');info.className='product-info';
      const labels=document.createElement('div');const title=document.createElement('h3');title.textContent=c.name;
      const group=document.createElement('small');group.textContent=c.group;labels.append(title,group);
      const price=document.createElement('p');price.className='product-price';price.textContent=StorePricing.format(c.priceMinor);labels.append(price);
      let sizeSelect=null;
      if(c.sizes.length){
        const label=document.createElement('label');label.className='card-size';label.append('Size ');
        sizeSelect=document.createElement('select');sizeSelect.setAttribute('aria-label','Choose size for '+c.name);
        const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='Select size';sizeSelect.append(placeholder);
        for(const size of c.sizes){const option=document.createElement('option');option.value=size;option.textContent=size;sizeSelect.append(option);}
        label.append(sizeSelect);labels.append(label);
      }
      if(c.stock==='coming_soon'&&c.arrival){const arrival=document.createElement('small');arrival.textContent='Expected: '+c.arrival;labels.append(arrival);}
      if(c.description){const description=document.createElement('p');description.className='product-description';description.textContent=c.description;labels.append(description);}
      const add=document.createElement('button');add.className='add';add.dataset.add=c.name;add.setAttribute('aria-label','Add '+c.name+' to enquiry bag');add.innerHTML=icon('plus');
      if(c.stock==='out_of_stock'){add.disabled=true;add.removeAttribute('data-add');add.setAttribute('aria-label',c.name+' is out of stock');}
      if(sizeSelect){sizeSelect.addEventListener('change',()=>{add.dataset.size=sizeSelect.value;});}
      info.append(labels,add);card.append(picture,info);grid.append(card);
    }
  };
}
