const fs=require('fs'),f=fs.readdirSync('/input')[0]
fs.writeFileSync('/output/'+f.slice(0,-3)+'.out',fs.readFileSync('/input/'+f,'utf8').replace(/[a-z]/gi,c=>String.fromCharCode(c.charCodeAt()^32)))
