import a from 'node:fs';
const [i]=a.readdirSync('/input');
a.writeFileSync('/output/'+i.replace('in','out'),a.readFileSync('/input/'+i,'utf8').replace(/.+\n/,'').replace(/(.)\1*/g,a=>a.length+a[0]))