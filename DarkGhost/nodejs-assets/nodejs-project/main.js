const rn_bridge = require('rn-bridge');
['log','error','warn'].forEach(k => {
  const asli = console[k];
  console[k] = (...a) => { asli(...a); rn_bridge.channel.send(a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ')); };
});
process.on('uncaughtException', e => console.error('ERROR:', e.message));
require('./connection.js');
