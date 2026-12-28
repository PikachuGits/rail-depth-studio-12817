import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const cwd=fileURLToPath(new URL('./reference/',import.meta.url))
for(const [bin,...args] of [
  ['node','-v'],['npm','-v'],['npm','ci'],['npx','playwright','install','chromium'],['npm','run','build'],
  ['node','../rubric/services.mjs'],['npm','test']
]){
  console.log('$',bin,...args)
  const child=spawnSync(bin,args,{cwd,stdio:'inherit',shell:process.platform==='win32',timeout:600000,env:{...process.env,npm_config_audit:'false',npm_config_fund:'false'}})
  if(child.error)throw child.error
  if(child.status!==0)process.exit(child.status||1)
}
