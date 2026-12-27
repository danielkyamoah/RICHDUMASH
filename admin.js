const $ = s => document.querySelector(s);
const backend = StoreBackend;
let db, products = [], profile = {}, editing = null, previewUrl = '', studioUser = null;
const sizeInputs=()=>[...document.querySelectorAll('#size-field input[name="sizes"]')];
function syncSizes(sizes){
  const clothing=StoreSizes.clothing.includes($('#product-category').value);
  $('#size-field').hidden=!clothing;
  if(sizes!==undefined||!clothing)for(const input of sizeInputs())input.checked=clothing&&StoreSizes.normalize(sizes).includes(input.value);
}
const status = message => { const el=$('#admin-status');el.textContent=message;el.hidden=!message; };
const busy = value => document.querySelectorAll('#studio button, #login-form button').forEach(b => b.disabled=value);
function resetProduct(){
  editing=null;$('#product-form').reset();$('#form-title').textContent='Add a product';
  syncSizes([]);
  $('#save-product').textContent='Publish product';$('#cancel-edit').hidden=true;
  if(previewUrl) URL.revokeObjectURL(previewUrl);previewUrl='';
  $('#preview').hidden=true;$('#preview').removeAttribute('src');
}
function renderProducts(){
  const list=$('#admin-list');list.replaceChildren();
  if(!products.length){const p=document.createElement('p');p.className='help';p.textContent='No products published yet.';list.append(p);return;}
  for(const p of products){
    const row=document.createElement('div');row.className='admin-item';
    const img=document.createElement('img');img.src=backend.publicUrl(p.imagePath);img.alt='';
    const copy=document.createElement('div');copy.className='item-copy';
    const name=document.createElement('strong');name.textContent=p.name;
    const category=document.createElement('small');category.textContent=p.category+' · '+({in_stock:'In stock',out_of_stock:'Out of stock',coming_soon:'New stock arriving'})[p.stock||'in_stock']+' · '+StorePricing.format(p.priceMinor);copy.append(name,document.createElement('br'),category);
    const actions=document.createElement('div');actions.className='admin-actions';
    const edit=document.createElement('button');edit.className='secondary';edit.textContent='Edit';
    edit.addEventListener('click',()=>{resetProduct();editing=p.id;$('#product-name').value=p.name;$('#product-category').value=p.category;syncSizes(p.sizes||[]);$('#product-price').value=StorePricing.input(p.priceMinor);$('#product-stock').value=p.stock||'in_stock';$('#product-arrival').value=p.arrival||'';$('#product-description').value=p.description||'';$('#form-title').textContent='Edit product';$('#save-product').textContent='Save changes';$('#cancel-edit').hidden=false;$('#preview').src=backend.publicUrl(p.imagePath);$('#preview').hidden=false;$('#product-name').focus()});
    const remove=document.createElement('button');remove.className='secondary';remove.textContent='Remove';
    remove.addEventListener('click',async()=>{
      if(!confirm('Remove '+p.name+' from the storefront?'))return;
      busy(true);try{const next=products.filter(x=>x.id!==p.id);await backend.write('catalog.json',next);products=next;if(editing===p.id)resetProduct();renderProducts();status('Product removed.');}catch(e){status(e.message||'Could not remove product.')}finally{busy(false)}
    });
    actions.append(edit,remove);row.append(img,copy,actions);list.append(row);
  }
}
async function loadStudio(user){
  studioUser=user;
  $('#login-panel').hidden=true;$('#studio').hidden=false;$('#signed-in').textContent='Signed in as '+user.email;
  $('#admin-editors').inert=true;$('#retry-content').hidden=true;
  try{
    const [catalog,story]=await Promise.all([backend.read('catalog.json',[]),backend.read('profile.json',{})]);
    products=Array.isArray(catalog)?catalog:[];profile=story||{};
    $('#founder-name').value=profile.name||'';$('#founder-headline').value=profile.headline||'';$('#founder-bio').value=profile.bio||'';
    renderProducts();$('#admin-editors').inert=false;status('');
  }catch(e){
    const message=e.message||'Could not load store content.';
    status(/bucket not found/i.test(message)
      ?'Storage bucket "'+window.STORE_CONFIG.bucket+'" was not found in this Supabase project. Create the bucket, then retry.'
      :message+' Retry loading before publishing.');
    $('#retry-content').hidden=false;
  }
}
$('#retry-content').addEventListener('click',()=>{if(studioUser)loadStudio(studioUser)});
function showLogin(){$('#studio').hidden=true;$('#login-panel').hidden=false;$('#signed-in').textContent='';resetProduct();}
$('#product-category').replaceChildren(...backend.categories.map(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;return o}));
$('#product-category').addEventListener('change',()=>syncSizes());
syncSizes([]);
$('#product-file').addEventListener('change',()=>{
  if(previewUrl)URL.revokeObjectURL(previewUrl);
  const file=$('#product-file').files[0];if(!file){$('#preview').hidden=true;return;}
  previewUrl=URL.createObjectURL(file);$('#preview').src=previewUrl;$('#preview').hidden=false;
});
$('#cancel-edit').addEventListener('click',resetProduct);
$('#product-form').addEventListener('submit',async event=>{
  event.preventDefault();
  const name=$('#product-name').value.trim(),category=$('#product-category').value,description=$('#product-description').value.trim(),file=$('#product-file').files[0];
  const sizes=StoreSizes.clothing.includes(category)?sizeInputs().filter(input=>input.checked).map(input=>input.value):[];
  if(StoreSizes.clothing.includes(category)&&!sizes.length){status('Select at least one available clothing size.');return;}
  if(!name||name in Object.prototype){status('Enter a different product name.');return;}
  if(products.some(p=>p.id!==editing&&p.name.toLowerCase()===name.toLowerCase())){status('A product with that name already exists.');return;}
  if(!editing&&!file){status('Choose a product photo first.');return;}
  busy(true);status('Publishing product…');
  try{
    const priceMinor=StorePricing.parse($('#product-price').value);
    const current=products.find(p=>p.id===editing);
    const imagePath=file?await backend.upload(file,'products/'+category.toLowerCase()):current.imagePath;
    const stock=$('#product-stock').value,arrival=stock==='coming_soon'?$('#product-arrival').value.trim():'';
    const item={id:editing||crypto.randomUUID(),name,category,description,imagePath,stock,arrival,priceMinor,sizes};
    const next=editing?[item,...products.filter(p=>p.id!==editing)]:[item,...products];
    await backend.write('catalog.json',next);products=next;resetProduct();renderProducts();status('Product published. ');
    const link=document.createElement('a');link.href='shop.html?section='+encodeURIComponent(category)+'#shop';link.textContent='View in THE SHOP';link.className='admin-link';$('#admin-status').append(link);
  }catch(e){status(e.message||'Could not publish product.');}finally{busy(false)}
});
$('#profile-form').addEventListener('submit',async event=>{
  event.preventDefault();
  const storyNotice=$('#story-status');
  const report=message=>{storyNotice.textContent=message;storyNotice.hidden=false};
  const bio=$('#founder-bio').value.trim();
  if(!bio){report('Add her story before publishing.');return;}
  busy(true);report('Publishing story…');
  let stage='Preparing the story';
  try{
    const file=$('#founder-file').files[0];
    stage='Uploading the portrait';
    const portraitPath=file?await backend.upload(file,'founder'):profile.portraitPath||'';
    const next={name:$('#founder-name').value.trim(),headline:$('#founder-headline').value.trim(),bio,portraitPath};
    stage='Saving the story';
    await backend.write('profile.json',next);profile=next;$('#founder-file').value='';report('Founder’s story published. Open About her to view it.');
  }catch(e){report(stage+' failed. '+(e.message||'Please try again.'));}finally{busy(false)}
});
$('#login-form').addEventListener('submit',async event=>{
  event.preventDefault();busy(true);status('Signing in…');
  try{const {data,error}=await db.auth.signInWithPassword({email:$('#email').value.trim(),password:$('#password').value});if(error)throw error;$('#password').value='';status('');await loadStudio(data.user);}
  catch(e){status(e.message||'Could not sign in.');}finally{busy(false)}
});
$('#sign-out').addEventListener('click',async()=>{
  const {error}=await db.auth.signOut();if(error){status(error.message);return;}products=[];profile={};studioUser=null;showLogin();status('Signed out.');
});
(async()=>{
  if(!backend.configured){$('#config-notice').hidden=false;return;}
  try{db=await backend.client();const {data,error}=await db.auth.getUser();if(error||!data.user){showLogin();return;}await loadStudio(data.user);}
  catch(e){showLogin();status(e.message||'Could not connect to Supabase.');}
})();
