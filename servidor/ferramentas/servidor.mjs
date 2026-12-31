// Servidor do jogo. "node ferramentas/servidor.mjs" abre só neste PC; com --celular, abre também na rede Wi-Fi.
// As carreiras ficam em salvos/, então PC e celular do dono continuam o mesmo jogo. As salas ficam em salvos/salas/.
// Só o próprio PC e os aparelhos que abriram o link com a chave leem ou gravam as carreiras. Convidados jogam a deles, no aparelho deles.
// Opções: --porta=8124 --salvos=pasta. --publico: pra hospedar na internet, sem nenhuma carreira no servidor (usa a variável PORT).
import http from "node:http";import fs from "node:fs";import path from "node:path";import os from "node:os";import zlib from "node:zlib";import crypto from "node:crypto";import {exec} from "node:child_process";import {fileURLToPath} from "node:url";import * as salas from "./salas.mjs";
const aqui=path.dirname(fileURLToPath(import.meta.url)),raiz=path.resolve(aqui,"../jogo"),arg=k=>process.argv.find(a=>a.startsWith(`--${k}=`))?.split("=")[1],pub=true,cel=pub||process.argv.includes("--celular"),VER=7,salvos=path.resolve(arg("salvos")||path.join(aqui,"../salvos"));
// aberto pela entrada única (pasta entrada/): o menu ganha "Trocar de esporte" e o jogo fecha junto com ela
const portal=+arg("portal")||0;if(portal)process.stdin.resume().on("end",()=>{process.emit("SIGTERM");process.exit()}).on("error",()=>{});
let porta=+arg("porta")||+process.env.PORT||8123;const MODOS={dono:"carreira",dono2:"carreira-2",dono3:"carreira-3",tecnico:"tecnico",tecnico2:"tecnico-2",tecnico3:"tecnico-3",jogador:"jogador",jogador2:"jogador-2",jogador3:"jogador-3"},arqDe=m=>path.join(salvos,MODOS[m]+".json");
const tp={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg"};
const ips=()=>[];
const abrir=()=>{if(process.argv.includes("--abrir"))exec("start \"\" http://localhost:"+porta)};
// chave do dono: fica num arquivo e vai no link do celular dele
let chave="";if(!pub){const f=path.join(salvos,"chave.txt");try{chave=fs.readFileSync(f,"utf8").trim()}catch{}if(!/^[a-z0-9]{10}$/.test(chave)){chave=Array.from({length:10},()=>"abcdefghjkmnpqrstuvwxyz23456789"[crypto.randomInt(31)]).join("");fs.mkdirSync(salvos,{recursive:true});fs.writeFileSync(f,chave)}}
const local=q=>/^(::1|127\.|::ffff:127\.)/.test(q.socket.remoteAddress||"")&&/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(q.headers.host||""),dono=q=>!pub&&(local(q)||(q.headers.cookie||"").split(/;\s*/).includes("ddb="+chave));
const js=(r,c,o)=>r.writeHead(c,{"content-type":"application/json","cache-control":"no-store"}).end(typeof o=="string"?o:JSON.stringify(o));
const corpo=(q,r,max,f)=>{if(!/json/.test(q.headers["content-type"]||""))return js(r,415,{});const p=[];let n=0;q.on("data",b=>{n+=b.length;if(n>max){js(r,413,{});q.destroy()}else p.push(b)}).on("end",()=>{if(n>max)return;let g;try{g=JSON.parse(Buffer.concat(p).toString("utf8"))}catch{return js(r,400,{})}try{f(g,Buffer.concat(p))}catch(e){console.log("  Erro:",e.stack);if(!r.headersSent)js(r,500,{erro:"Deu ruim aqui no servidor."})}})};
// antivírus e OneDrive seguram o arquivo por instantes: insiste um pouco antes de desistir
const troca=(de,pra)=>{for(let i=0;;i++)try{return fs.renameSync(de,pra)}catch(e){if(i>15||!/EPERM|EBUSY|EACCES/.test(e.code))throw e;Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,80)}};
const gravar=(q,r,m)=>corpo(q,r,12e6,(g,t)=>{const arq=arqDe(m);if(!g||!g.js||!g.ts||!g.salvo||(g.modo||"dono")!=({dono:"dono",tecnico:"tec",jogador:"jog"})[m.replace(/\d$/,"")])return js(r,400,{});fs.mkdirSync(salvos,{recursive:true});
 if(fs.existsSync(arq)){let v=null;try{v=JSON.parse(fs.readFileSync(arq,"utf8"))}catch{}if(v&&v.nid==g.nid&&v.salvo>g.salvo)return js(r,409,{});if(!v||v.nid!=g.nid)fs.copyFileSync(arq,path.join(salvos,`${MODOS[m]}-anterior-${Date.now()}.json`))}
 fs.writeFileSync(arq+".tmp",t);troca(arq+".tmp",arq);js(r,200,{ok:1})});
salas.usaPasta(path.join(salvos,"salas"));for(const s of["SIGINT","SIGTERM","SIGHUP"])process.on(s,()=>{salas.gravaTodas();process.exit()});
const zip=new Map();// texto comprimido, pra abrir rápido no celular
const manda=(q,r,f,b)=>{const e=path.extname(f),h={"content-type":tp[e]||"application/octet-stream","x-content-type-options":"nosniff","cache-control":/fotos/.test(f)?"max-age=604800":"no-cache"};if(/\.(js|css|html|json|svg)$/.test(e)&&/gzip/.test(q.headers["accept-encoding"]||"")){const k=f+b.length+fs.statSync(f).mtimeMs;let z=zip.get(k);if(!z)zip.set(k,z=zlib.gzipSync(b));h["content-encoding"]="gzip";b=z}r.writeHead(200,h).end(b)};
const srv=http.createServer((q,r)=>{let u,pr;try{const x=new URL(q.url,"http://x");u=decodeURIComponent(x.pathname);pr=x.searchParams}catch{r.writeHead(400).end();return}
 if(u=="/carreira")u="/salvo/dono";const m=/^\/salvo\/((?:dono|tecnico|jogador)[23]?)$/.exec(u);
 if(m){if(!dono(q))return js(r,403,{convidado:1});if(q.method=="PUT")return gravar(q,r,m[1]);return fs.readFile(arqDe(m[1]),"utf8",(e,t)=>js(r,200,e?"null":t))}
 if(u=="/endereco"){const l=cel&&!pub?ips().map(i=>`http://${i}:${porta}`):[],d=dono(q);return js(r,200,{ver:VER,portal,cel:d?l.map(x=>`${portal?x.replace(/\d+$/,portal):x}/?k=${chave}`):[],amigos:l,dono:d,publico:pub})}
 if(u=="/sala"&&q.method=="POST")return corpo(q,r,2e3,g=>js(r,200,salas.criar(g||{})));
 const s=/^\/sala\/([A-Za-z]{4})(?:\/(entrar|acao|eventos|liga))?$/.exec(u);
 if(s){const c=s[1].toUpperCase();if(!s[2]){const e=salas.existe(c);return js(r,e?200:404,e||{})}if(s[2]=="eventos")return salas.escuta(c,pr.get("tk"),q,r);if(s[2]=="liga"){const l=salas.liga(c,pr.get("tk"));return js(r,l?200:404,l||{})}if(q.method!="POST")return js(r,405,{});return corpo(q,r,8e3,g=>s[2]=="entrar"?js(r,200,salas.entrar(c,g?.nome,g?.tk,g?.cara)):(e=>js(r,200,e?{erro:e}:{ok:1}))(salas.acao(c,g?.tk,String(g?.a),g?.v)))}
 if(q.method!="GET"&&q.method!="HEAD"){r.writeHead(405).end();return}
 if(u=="/"&&pr.get("k")&&!pub){const ok=pr.get("k")===chave;r.writeHead(302,{location:"/",...(ok?{"set-cookie":`ddb=${chave}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax`}:{})}).end();return}
 const f=path.resolve(raiz,"."+(u=="/"?"/index.html":u));if(!f.startsWith(raiz+path.sep)){r.writeHead(403).end();return}fs.readFile(f,(e,b)=>{if(e){r.writeHead(404).end();return}manda(q,r,f,b)})});
srv.on("error",async e=>{if(e.code=="EADDRINUSE"){// porta ocupada: se for uma versão antiga do jogo (ou outro programa), sobe esta em outra porta
 let v=0;try{v=(await(await fetch(`http://localhost:${porta}/endereco`,{signal:AbortSignal.timeout(2500)})).json()).ver||0}catch{}if(v!=VER&&!arg("porta")&&!process.env.PORT&&porta<8173){porta+=10;return srv.listen(porta,cel?"0.0.0.0":"127.0.0.1")}console.log("\n  O jogo já está aberto em outra janela. Abrindo no navegador...\n");abrir()}else console.log("\n  Não consegui iniciar o jogo:",e.message)});
srv.on("listening",()=>{console.log(`\n  No PC:           http://localhost:${porta}`);if(cel&&!pub){const l=ips();console.log(l.length?`  No SEU celular:  http://${l[0]}:${porta}/?k=${chave}\n  Pros amigos:     http://${l[0]}:${porta}   (no mesmo Wi-Fi)`:"  No celular: não achei o Wi-Fi deste PC.")}console.log("\n  Deixe esta janela aberta enquanto joga.\n");abrir()});srv.listen(porta,cel?"0.0.0.0":"127.0.0.1");
