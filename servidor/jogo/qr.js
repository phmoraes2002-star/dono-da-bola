// QR code (versões 2 a 5, correção L, máscara 0), só pro convite da sala.
(function(){const EX=[],LG=[];let x=1;for(let i=0;i<255;i++){EX[i]=x;LG[x]=i;x<<=1;if(x&256)x^=285}for(let i=255;i<512;i++)EX[i]=EX[i-255];const mul=(a,b)=>a&&b?EX[LG[a]+LG[b]]:0;
const VS=[[2,34,10,18],[3,55,15,22],[4,80,20,26],[5,108,26,30]];
const ec=(d,n)=>{let g=[1];for(let i=0;i<n;i++){const h=Array(g.length+1).fill(0);g.forEach((c,j)=>{h[j]^=c;h[j+1]^=mul(c,EX[i])});g=h}const r=[...d,...Array(n).fill(0)];for(let i=0;i<d.length;i++){const c=r[i];if(c)g.forEach((k,j)=>r[i+j]^=mul(k,c))}return r.slice(d.length)};
const mat=t=>{const by=[...new TextEncoder().encode(t)],vs=VS.find(v=>by.length<=v[1]-2);if(!vs)return null;const[v,nd,ne,al]=vs,N=17+4*v;let b="0100"+by.length.toString(2).padStart(8,"0")+by.map(c=>c.toString(2).padStart(8,"0")).join("")+"0000";b=b.slice(0,nd*8);while(b.length%8)b+="0";const d=b.match(/.{8}/g).map(s=>parseInt(s,2));for(let i=0;d.length<nd;i++)d.push(i%2?17:236);
 const bits=[...d,...ec(d,ne)].map(c=>c.toString(2).padStart(8,"0")).join(""),m=Array.from({length:N},()=>Array(N).fill(null)),S=(r,c,k)=>{if(r>=0&&c>=0&&r<N&&c<N)m[r][c]=k?1:0};
 for(const[r,c]of[[0,0],[0,N-7],[N-7,0]])for(let i=-1;i<8;i++)for(let j=-1;j<8;j++)S(r+i,c+j,i>=0&&i<7&&j>=0&&j<7&&(i%6==0||j%6==0||(i>1&&i<5&&j>1&&j<5)));
 for(let i=8;i<N-8;i++){S(6,i,i%2==0);S(i,6,i%2==0)}for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)S(al+i,al+j,Math.max(Math.abs(i),Math.abs(j))!=1);S(N-8,8,1);
 const F="111011111000100";for(let i=0;i<15;i++){const k=+F[i];if(i<6)S(8,i,k);else if(i==6)S(8,7,k);else if(i==7)S(8,8,k);else if(i==8)S(7,8,k);else S(14-i,8,k);if(i<7)S(N-1-i,8,k);else S(8,N-15+i,k)}
 let p=0,up=true;for(let c=N-1;c>0;c-=2){if(c==6)c--;for(let i=0;i<N;i++){const r=up?N-1-i:i;for(const q of[c,c-1])if(m[r][q]===null)m[r][q]=(+(bits[p++]||0))^((r+q)%2==0?1:0)}up=!up}return m};
const QR=globalThis.QR=t=>{const m=mat(t);if(!m)return"";const N=m.length;let p="";m.forEach((l,r)=>l.forEach((k,c)=>{if(k)p+=`M${c} ${r}h1v1h-1z`}));return`<svg viewBox="-2 -2 ${N+4} ${N+4}" shape-rendering="crispEdges" role="img" aria-label="QR code do convite"><path d="${p}" fill="#000"/></svg>`};QR.mat=mat;QR.ec=ec})();
