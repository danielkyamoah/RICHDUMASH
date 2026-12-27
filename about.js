document.querySelector('#year').textContent = new Date().getFullYear();
if (StoreBackend.configured) {
  StoreBackend.read('profile.json', null).then(profile => {
    if (!profile) return;
    if (profile.name) document.querySelector('#founder-name').textContent = profile.name;
    if (profile.headline) document.querySelector('#founder-headline').textContent = profile.headline;
    if (profile.bio) document.querySelector('#founder-bio').textContent = profile.bio;
    if (profile.portraitPath) {
      const image = document.createElement('img');
      image.alt = profile.name ? 'Portrait of ' + profile.name : 'Portrait of the founder';
      image.src = StoreBackend.publicUrl(profile.portraitPath);
      image.addEventListener('load', () => document.querySelector('#portrait').replaceChildren(image), {once:true});
    }
  }).catch(() => {});
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.story-visual,.story-copy').forEach(el => el.classList.add('enter'));
}
