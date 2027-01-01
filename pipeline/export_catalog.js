// מייצא את כללי הזיהוי מהאפליקציה לקובץ שהאיסוף קורא
const {ING,CHAINS}=require('../www/catalog.js');
require('fs').writeFileSync(__dirname+'/catalog.json',JSON.stringify({items:ING,chains:CHAINS.filter(c=>c.src)}));
