/* Prices are stored as integer pesewas. A null price means price on request. */
window.StorePricing = {
  parse(value) {
    const text=String(value).trim();
    if(!text)return null;
    if(!/^\d{1,6}(\.\d{1,2})?$/.test(text))throw new Error('Enter a valid price with up to two decimal places.');
    const [whole,fraction='']=text.split('.');
    return Number(whole)*100+Number(fraction.padEnd(2,'0'));
  },
  valid(minor) {return Number.isSafeInteger(minor)&&minor>=0&&minor<=99999999;},
  format(minor) {
    if(!Number.isSafeInteger(minor)||minor<0)return 'Price on request';
    return 'GH₵ '+(minor/100).toLocaleString('en-GH',{minimumFractionDigits:2,maximumFractionDigits:2});
  },
  input(minor) {return this.valid(minor)?(minor/100).toFixed(2):'';}
};
