
const {readdirSync,readFileSync,writeFileSync}=require('node:fs')
const {createHash}=require('node:crypto')
const resources=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(file=>{
    const name=dir+'/'+file.name
    return file.isDirectory()?resources(name):[name.slice('public'.length)]
})
const files=['/',...resources('public').filter(path=>!['/sw.js','/index.html'].includes(path)).sort()]
const hash=createHash('sha256')
const worker=readFileSync('worker.js','utf8').trim()
hash.update(worker)
for(const file of files)hash.update(file).update(readFileSync(file==='/'?'public/index.html':'public'+file))
const version='pediu-shell-'+hash.digest('hex').slice(0,16)
writeFileSync('public/sw.js',`const version=${JSON.stringify(version)}\nconst files=${JSON.stringify(files,null,2)}\n${worker}\n`)
console.log(version,files.length,'recursos offline')

