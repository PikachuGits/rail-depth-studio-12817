import {mkdir,copyFile,cp} from 'node:fs/promises'
import {resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
export const root=fileURLToPath(new URL('../',import.meta.url))
export async function build(dest=resolve(root,'dist'),data=resolve(root,'../inputs/case.json')){
  await mkdir(dest,{recursive:true})
  await cp(resolve(root,'src'),dest,{recursive:true})
  for(const [file,name] of [[data,'case.json'],['../inputs/mark.svg','mark.svg'],
    ['node_modules/three/build/three.module.min.js','three.js'],
    ['node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js','RoundedBoxGeometry.js'],
    ['node_modules/three/LICENSE','three.LICENSE.txt']]){
    await copyFile(resolve(root,file),resolve(dest,name))
  }
}
if(pathToFileURL(process.argv[1]).href===import.meta.url) {
  await build()
  console.log('dist/index.html ready')
}
