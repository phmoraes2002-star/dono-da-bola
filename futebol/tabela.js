// Tabela de classificação dos três modos: dourado pro campeão (só quando a temporada acaba), uma cor pra cada vaga e vermelho pra queda.
// As zonas seguem a regra do motor: vagas por país, campeão da copa nacional e, com a temporada encerrada, as vagas que saíram de verdade.
(function(){const J=globalThis.J,V=globalThis.V,es=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const acabou=()=>J.G().fase=="fim";
J.zonas=l=>{const G=J.G(),p=l.slice(0,3),t=J.tabela(l).map(x=>x.id),n=t.length,z={};if(l[3]!="1"){t.slice(0,2).forEach(i=>z[i]="sobe");if(acabou())z[t[0]]="camp";return z}
 const br=p=="bra",[a,b]=br?["li","sa"]:["cl","el"],v=J.vagasDe(p);let C=[];t.slice(-2).forEach(i=>z[i]="cai");let A,B;
 if(acabou()&&G.vagas?.[a]&&G.vagas?.[b]){const pr=k=>(G.preN?.[k]||[]).flatMap(x=>[x.a,x.b]);A=t.filter(i=>G.vagas[a].includes(i)||pr(a).includes(i));B=t.filter(i=>G.vagas[b].includes(i));C=t.filter(i=>G.vagas.co?.includes(i)||pr("co").includes(i))}
 else{A=[...v.dir,...v.pre];B=v.seg;C=v.ter}
 // quem cai e leva vaga pela copa fica com a cor da queda
 for(const i of A)z[i]??=a;for(const i of B)z[i]??=b;for(const i of C)z[i]??="co";if(acabou())z[t[0]]="camp";return z};
const NOME=k=>({camp:"Campeão",cai:"Rebaixamento",sobe:"Acesso"})[k]||J.compNome(k);
V.legZ=ks=>`<div class="tz-l">${ks.map(k=>`<span><i class="z-${k}"></i>${NOME(k)}</span>`).join("")}</div>`;
// o: {eu: time em destaque, logo, clica: abre o time ao tocar}
V.tabLiga=(l,o)=>{const t=J.tabela(l),z=J.zonas(l),ks=["camp","li","cl","sa","el","co","sobe","cai"].filter(k=>Object.values(z).includes(k));return`<div class="cx tb tz"><table><tr><th></th><th>${es(J.compNome(l))}</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th>SG</th></tr>${t.map((x,i)=>`<tr class="${z[x.id]?"z z-"+z[x.id]:""} ${x.id==o.eu?"eu":""}"${o.clica?` data-a="vertime" data-v="${x.id}"`:""}><td><b>${i+1}</b></td><td>${o.logo(x.id)}<span>${es(x.nome)}</span>${x.pn?.v?` <small class="no" title="${es(x.pn.m)}">(−${x.pn.v})</small>`:""}</td><td><b>${x.pts}</b></td><td>${x.v+x.e+x.d}</td><td>${x.v}</td><td>${x.e}</td><td>${x.d}</td><td>${x.gp-x.gc>0?"+":""}${x.gp-x.gc}</td></tr>`).join("")}</table></div>${V.legZ(ks)}`};
if(globalThis.document){const s=document.createElement("style");s.textContent=`
.z-camp{--z:#f2c230;--zt:#2a1f00}.z-li,.z-sobe{--z:#2fae5f;--zt:#fff}.z-sa{--z:#2f7fe0;--zt:#fff}.z-cl{--z:#2f6fe4;--zt:#fff}.z-el{--z:#f3a32b;--zt:#2a1800}.z-co{--z:#2fae5f;--zt:#fff}.z-cai{--z:#dc3d44;--zt:#fff}
.tz{padding:0!important;overflow:hidden}.tz table{border-collapse:separate;border-spacing:0 2px}.tz td:first-child,.tz th:first-child{width:34px;padding:0 4px 0 0!important;text-align:center}.tz td:first-child b{display:grid;place-items:center;height:34px;font:700 1rem var(--cond);border-radius:0 6px 6px 0}
.tz tr.z>td{background:color-mix(in srgb,var(--z) 15%,transparent)}.tz tr.z>td:first-child{background:none}.tz tr.z td:first-child b{background:var(--z);color:var(--zt)}
.tz tr.z-camp>td{background:linear-gradient(#f2c23052,#f2c23024)}.tz tr.z-camp>td:nth-child(2) span{font-weight:700;color:#ffdf7e}.tz tr.eu>td,.tz tr.eu>td b{color:#fff!important}.tz tr.eu.z>td{background:color-mix(in srgb,var(--z) 34%,transparent)}.tz tr.eu>td:nth-child(2){box-shadow:inset 3px 0 0 var(--tx,#fff)}.tz tr.eu>td:nth-child(2) span{font-weight:700}
.tz-l{display:flex;flex-wrap:wrap;gap:6px 16px;margin:10px 2px 4px;font-size:.9rem}.tz-l span{display:flex;align-items:center;gap:6px}.tz-l i{width:14px;height:14px;border-radius:4px;background:var(--z)}`;document.head.append(s)}
})();
