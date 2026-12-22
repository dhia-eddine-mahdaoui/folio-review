// Folio's analysis tools (analyze_text, analyze_pdf) as a stdio MCP server.
// It runs without the desktop app or workbench: each JSON-RPC line on stdin
// goes through the same service() handler the HTTP /mcp route uses, and the
// reply goes to stdout. Workspace tools need the desktop app and are not listed.
import {createInterface} from 'node:readline'
import {getDocument} from 'unpdf/pdfjs'
import {service} from './service.js'
import {readPages} from './pages.js'

const read=async data=>readPages(getDocument({data,isEvalSupported:false,useSystemFonts:false,maxImageSize:16000000}))
const origin='http://127.0.0.1'
const send=message=>process.stdout.write(JSON.stringify(message)+'\n')
const maxLine=12*1024*1024

async function handle(line){
  if(!line.trim())return
  if(line.length>maxLine)return send({jsonrpc:'2.0',id:null,error:{code:-32600,message:'Message too large'}})
  let id=null
  try{id=JSON.parse(line)?.id??null}catch{return send({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}})}
  const request=new Request(origin+'/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:line})
  const response=await service(request,read)
  if(!response||response.status===202)return
  const text=await response.text()
  let message
  try{message=JSON.parse(text)}catch{message=null}
  if(message?.jsonrpc==='2.0')return send(message)
  send({jsonrpc:'2.0',id,error:{code:-32603,message:message?.error||'Request failed'}})
}

let queue=Promise.resolve()
createInterface({input:process.stdin,crlfDelay:Infinity}).on('line',line=>{
  queue=queue.then(()=>handle(line)).catch(error=>send({jsonrpc:'2.0',id:null,error:{code:-32603,message:error.message}}))
})
