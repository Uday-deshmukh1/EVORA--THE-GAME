import {mkdir,cp,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const file of ['index.html','icon.svg'])await copyFile(file,'dist/'+file);
await cp('src','dist/src',{recursive:true});
console.log('Built offline game in dist/');
