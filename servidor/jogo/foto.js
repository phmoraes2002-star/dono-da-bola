// Foto no editor de visual: vira um avatar desenhado parecido, ou vai pro corpo do personagem.
// Tudo acontece no próprio aparelho: a imagem nunca é enviada pra serviço nenhum. Só o recorte de 216x252 fica na carreira.
(function(){const V=globalThis.V,F=globalThis.FOTO={},W=216,H=252,X=x=>Math.round((x-24)*3),Y=y=>Math.round((y-4)*3); // o recorte cobre x de 24 a 96 e y de 4 a 88 do desenho
let img=null,z=1,mx=0,my=0,msg="",dono=null;
// ---------- cor: tudo em Lab, que mede diferença do jeito que o olho vê
const lab=([r,g,b])=>{const f=v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92},R=f(r),G=f(g),B=f(b),h=t=>t>.008856?Math.cbrt(t):7.787*t+16/116,x=h((.4124*R+.3576*G+.1805*B)/.9505),y=h(.2126*R+.7152*G+.0722*B),w=h((.0193*R+.1192*G+.9505*B)/1.089);return[116*y-16,500*(x-y),200*(y-w)]};
const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},d=(a,b,l=1)=>Math.hypot((a[0]-b[0])*l,a[1]-b[1],a[2]-b[2]);
const med=(l,q=.5)=>{const c=i=>{const s=l.map(p=>p[i]).sort((a,b)=>a-b);return s[Math.min(s.length-1,Math.floor(s.length*q))]||0};return[c(0),c(1),c(2)]};
// lê o recorte alinhado e devolve um visual do jogo: {p,c,h,o,q,f,...}
F.le=(px,w=W)=>{const reg=(x0,y0,x1,y1,p=2)=>{const l=[];for(let y=Y(y0);y<Y(y1);y+=p)for(let x=X(x0);x<X(x1);x+=p){const i=(y*w+x)*4;l.push(lab([px[i],px[i+1],px[i+2]]))}return l},parte=(l,f)=>l.filter(f).length/(l.length||1);
 const bochecha=[...reg(45,54,52,60),...reg(68,54,75,60)],testa=reg(53,35,67,39),nariz=reg(57,48,63,55),base=med([...bochecha,...nariz],.55),pele=med([...bochecha,...nariz,...testa.filter(q=>d(q,base,.6)<18)],.46),fundo=med([...reg(25,5,30,16),...reg(90,5,95,16)]);
 // pele: compara com a paleta do jogo, com menos peso pro brilho, que muda com a luz
 const P=V.CORES.pele,p=P.map((h,i)=>[d(pele,lab(hex(h)),1),i]).sort((a,b)=>a[0]-b[0])[0][1];
 // cabelo: o que está dentro do crânio e não é pele
 const topo=[...reg(49,16,71,23)],lim=Math.max(13,pele[0]*.2),ehPele=q=>d(q,pele,.9)<lim||q[0]>pele[0]-6&&Math.abs(q[1]-pele[1])<9&&Math.abs(q[2]-pele[2])<11,cobre=parte(topo,q=>!ehPele(q)),cab=med(topo.filter(q=>!ehPele(q)).length>8?topo.filter(q=>!ehPele(q)):topo,.3);
 const sep=d(cab,fundo)>11,ehCab=q=>d(q,cab,.7)<19&&(!sep||d(q,cab)<d(q,fundo));
 const lados=(a,b,c)=>Math.min(parte(reg(a,b,a+5,c),ehCab),parte(reg(115-a,b,120-a,c),ehCab)),alto=sep?parte(reg(50,6,70,12),ehCab):0,tempora=(parte(reg(38,32,42,42),ehCab)+parte(reg(78,32,82,42),ehCab))/2,lar=sep?lados(30,34,48):0,baixo=sep?lados(32,62,78):0,topoV=alto>.55;
 const careca=cobre<.38||d(cab,pele,.8)<17||pele[0]<66&&cab[0]>pele[0]-26&&cab[0]>30&&d(cab,pele,0)<16,escura=pele[0]<52;let h=careca?(med(topo)[0]<pele[0]-5?"raspado":"careca"):topoV&&lar>.5?"afro":baixo>.34?(escura?"dread":"longo"):lar>.5?"cacheado":topoV?(escura?"flat":"topete"):tempora>.45?"curto":"degrade";
 const C=V.CORES.cabelo,nat=[0,1,2,7,5,6,3,4,8],c=careca?(pele[0]>72?1:0):nat.map(i=>[d(cab,lab(hex(C[i])),1)+(i==3&&(cab[1]<22||cab[0]<28)?40:0)+(i==4||i==8?cab[0]<62?40:6:0)+(i==2&&cab[0]<27?20:0)+(i>4&&i<8&&pele[0]<65&&cab[0]<pele[0]+3?40:0),i]).sort((a,b)=>a[0]-b[0])[0][1];
 // barba: queixo e lateral do maxilar mais escuros que a bochecha
 const bc=med(bochecha),esc=q=>q[0]<bc[0]-Math.max(9,bc[0]*.17),queixo=parte(reg(54,73,66,78),esc),max=Math.min(parte(reg(43,63,47,69),esc),parte(reg(73,63,77,69),esc)),big=parte(reg(53,60,67,62.500),esc),leve=q=>q[0]<bc[0]-5,som=parte([...reg(43,63,48,69),...reg(72,63,77,69),...reg(54,73,66,78)],leve);
 const o=[];if(queixo>.55&&max>.4)o.push("barba");else if(queixo>.5&&big>.4)o.push("cavanhaque");else if(queixo>.6)o.push("queixo");else if(big>.62)o.push("bigode");else if(som>.72&&big>.25)o.push("rala");
 return{p,h,c,o,e:c==5||c==6?4:c==2||c==7?1:0,s:1,b:2,f:1,ol:1,q:1,na:1}};
// ---------- alinhar o rosto na moldura
const pinta=(cv,guia)=>{const x=cv.getContext("2d",{willReadFrequently:true});x.fillStyle="#7d8796";x.fillRect(0,0,W,H);if(img){const s=Math.max(W/img.width,H/img.height)*z;x.drawImage(img,W/2-img.width*s/2+mx,H/2-img.height*s/2+my,img.width*s,img.height*s)}
 if(guia&&img){x.save();x.fillStyle="#06080caa";x.beginPath();x.rect(0,0,W,H);x.moveTo(X(60)+75,Y(45));x.ellipse(X(60),Y(45),75,114,0,0,Math.PI*2);x.fill("evenodd");x.strokeStyle="#ffc83d";x.lineWidth=2.500;x.beginPath();x.ellipse(X(60),Y(45),75,114,0,0,Math.PI*2);x.stroke();x.setLineDash([6,5]);x.lineWidth=1.500;x.beginPath();x.moveTo(X(38),Y(48));x.lineTo(X(82),Y(48));x.moveTo(X(50),Y(79));x.lineTo(X(70),Y(79));x.stroke();x.restore()}};
const recorte=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;pinta(c);return c},tela=()=>document.querySelector(".ft-cv"),segura=()=>{if(!img)return;const s=Math.max(W/img.width,H/img.height)*z,a=Math.max(0,(img.width*s-W)/2)+60,b=Math.max(0,(img.height*s-H)/2)+80;mx=Math.max(-a,Math.min(a,mx));my=Math.max(-b,Math.min(b,my))},redes=()=>{segura();const c=tela();if(c)pinta(c,1)};
F.painel=E=>{if(dono!=E.id){dono=E.id;img=null;msg=""}const usa=!!E.c.foto;setTimeout(redes);
 return`<p class="m">${img?"Arraste e use o zoom até os olhos ficarem na linha tracejada e o queixo no traço de baixo.":"Escolha uma foto de frente, com luz boa e sem boné. O jogo desenha um avatar parecido, ou usa a sua foto no corpo do personagem."}</p>${img?`<div class="ft-al"><canvas class="ft-cv" width="${W}" height="${H}" aria-label="Sua foto. Arraste pra alinhar"></canvas><label>Zoom<input type="range" class="ft-z" min="1" max="5" step=".02" value="${z}"></label></div><div class="bt"><button type="button" class="p" data-ft="avatar">Criar meu avatar</button>${E.semFoto?"":'<button type="button" data-ft="usar">Usar a foto</button>'}</div>`:""}${msg?`<p class="ok" role="status">${msg}</p>`:""}<div class="bt"><label class="ft-b">${img?"Trocar a foto":"Escolher foto"}<input type="file" accept="image/*" class="ft-i"></label>${usa?'<button type="button" data-ft="tirar">Tirar a foto</button>':""}</div><p class="m">A foto não é enviada pra nenhum serviço: a leitura acontece aqui, e o recorte fica guardado só na sua carreira.${E.semFoto?" Na sala, seus amigos veem o desenho.":""}</p>`};
const caixa=el=>el.closest(".edv");
document.addEventListener("change",e=>{const i=e.target;if(!i.classList?.contains("ft-i")||!i.files[0])return;const cx=caixa(i),u=URL.createObjectURL(i.files[0]),g=new Image();g.onload=async()=>{// guarda uma cópia menor: foto de celular tem 12 MP e deixaria o arrasto lento
  const k=Math.min(1,1100/Math.max(g.width,g.height)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(g.width*k));c.height=Math.max(1,Math.round(g.height*k));c.getContext("2d").drawImage(g,0,0,c.width,c.height);URL.revokeObjectURL(u);img=c;z=1;mx=my=0;msg="";
  // onde o navegador sabe achar rosto, já deixa alinhado
  try{if("FaceDetector"in globalThis){const r=(await new globalThis.FaceDetector({maxDetectedFaces:1}).detect(c))[0]?.boundingBox;if(r){const b=Math.max(W/c.width,H/c.height);z=Math.max(1,Math.min(5,138/r.width/b));const s=b*z;mx=(c.width/2-r.x-r.width/2)*s;my=Y(56)-H/2+(c.height/2-r.y-r.height/2)*s}}}catch{}
  V.edRefaz(cx)};g.onerror=()=>{msg="Não consegui abrir essa imagem. Tente outra, em JPG ou PNG.";V.edRefaz(cx)};g.src=u});
document.addEventListener("input",e=>{if(e.target.classList?.contains("ft-z")){const n=+e.target.value;mx*=n/z;my*=n/z;z=n;redes()}});
const dedos=new Map();let dist=0;
document.addEventListener("pointerdown",e=>{if(!e.target.classList?.contains("ft-cv"))return;e.target.setPointerCapture?.(e.pointerId);dedos.set(e.pointerId,[e.clientX,e.clientY]);dist=0;e.preventDefault()});
document.addEventListener("pointermove",e=>{const a=dedos.get(e.pointerId);if(!a)return;const c=tela();if(!c)return dedos.clear();const k=W/c.getBoundingClientRect().width;if(dedos.size==1){mx+=(e.clientX-a[0])*k;my+=(e.clientY-a[1])*k}dedos.set(e.pointerId,[e.clientX,e.clientY]);
 if(dedos.size==2){const[p,q]=[...dedos.values()],n=Math.hypot(p[0]-q[0],p[1]-q[1]);if(dist){const y=Math.max(1,Math.min(5,z*n/dist));mx*=y/z;my*=y/z;z=y;const r=document.querySelector(".ft-z");if(r)r.value=z}dist=n}redes()});
for(const t of["pointerup","pointercancel"])document.addEventListener(t,e=>{dedos.delete(e.pointerId);dist=0});
document.addEventListener("click",e=>{const b=e.target.closest?.("[data-ft]");if(!b)return;const cx=caixa(b),k=b.dataset.ft;if(k=="tirar"){msg="Foto tirada. O desenho voltou.";return V.edMuda(cx,{foto:undefined})}if(!img)return;const c=recorte(),v=F.le(c.getContext("2d").getImageData(0,0,W,H).data);
 if(k=="avatar"){msg="Pronto. Confira o cabelo, os olhos e os acessórios nas outras abas: óculos e brinco eu não consigo ver.";V.edMuda(cx,{...v,foto:undefined})}else{msg="Pronto. Sua foto já está no personagem.";V.edMuda(cx,{p:v.p,foto:c.toDataURL("image/jpeg",.84)})}});
})();
