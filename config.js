/* Set these values from your Supabase project. Use only the publishable (or legacy anon) key. */
window.STORE_CONFIG = {
  supabaseUrl: 'https://cbcwxtfwullbktetxdds.supabase.co',
  supabaseKey: 'sb_publishable_Ss8FmLTvKYrWbuGqmqwndg_qgoAmod-',
  bucket: 'storefront'
};
window.StoreBackend = (() => {
  const config = window.STORE_CONFIG;
  const configured = Boolean(config.supabaseUrl && config.supabaseKey);
  let clientPromise;
  const client = () => {
    if (!configured) return Promise.reject(new Error('Supabase has not been configured.'));
    if (!clientPromise) clientPromise = import('https://esm.sh/@supabase/supabase-js@2').then(({createClient}) => createClient(config.supabaseUrl, config.supabaseKey));
    return clientPromise;
  };
  const publicUrl = (path) => config.supabaseUrl.replace(/\/$/,'') + '/storage/v1/object/public/' + encodeURIComponent(config.bucket) + '/' + path.split('/').map(encodeURIComponent).join('/');
  const read = async (path, fallback) => {
    const response = await fetch(publicUrl(path) + '?t=' + Date.now(), {cache:'no-store'});
    if (!response.ok) {
      const detail=await response.json().catch(()=>({}));
      const message=String(detail.message||'');
      if ((response.status===404 || response.status===400) && /object not found|resource not found/i.test(message)) return fallback;
      throw new Error(message||'Could not load store content (HTTP '+response.status+').');
    }
    return response.json();
  };
  const write = async (path, value) => {
    const db = await client();
    const blob = new Blob([JSON.stringify(value)], {type:'application/json'});
    const {error} = await db.storage.from(config.bucket).upload(path, blob, {upsert:true, contentType:'application/json', cacheControl:'0'});
    if (error) throw error;
  };
  const upload = async (file, folder) => {
    const extensions = {'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
    const ext = extensions[file.type];
    if (!ext || file.size > 5 * 1024 * 1024) throw new Error('Choose a JPG, PNG or WebP image under 5 MB.');
    const db = await client();
    const name = folder + '/' + crypto.randomUUID() + '.' + ext;
    const {error} = await db.storage.from(config.bucket).upload(name, file, {contentType:file.type, cacheControl:'3600'});
    if (error) throw error;
    return name;
  };
  return {configured, client, publicUrl, read, write, upload, categories:['Hoodies','Sneakers','Jeans','Shirts','Caps','Slippers','Bags','Watches','Spectacles']};
})();
