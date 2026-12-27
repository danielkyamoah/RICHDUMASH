/* Clothing sizes and bag variants shared by the editor and storefront. */
window.StoreSizes = {
  values:['S','M','L','XL','XXL'],
  clothing:['Hoodies','Jeans','Shirts'],
  normalize(sizes){return Array.isArray(sizes)?this.values.filter(s=>sizes.includes(s)):[];},
  key(name,size){return this.values.includes(size)?'size|'+encodeURIComponent(name)+'|'+size:name;},
  decode(key){
    const parts=String(key).split('|');
    if(parts.length===3&&parts[0]==='size'&&this.values.includes(parts[2])){
      try{return {name:decodeURIComponent(parts[1]),size:parts[2]};}catch(e){}
    }
    return {name:key,size:''};
  },
  label(key){const item=this.decode(key);return item.name+(item.size?' · '+item.size:'');}
};
