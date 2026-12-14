f=require('fs');[i]=f.readdirSync('/input')
o=(f.readFileSync('/input/'+i)+'').replace(/.*\n/,'').replace(/([A-Z])\1*/g,m=>m.length+m[0])
f.writeFileSync('/output/'+i.slice(0,-2)+'out',o)
