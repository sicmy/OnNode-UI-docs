const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/VPLocalSearchBox.06dOPlWD.js","assets/chunks/framework.DAtmm2bd.js","assets/chunks/dist.TSagKuld.js","assets/chunks/property.CFuytzfs.js","assets/chunks/dist.DANZAkHW.js"])))=>i.map(i=>d[i]);
import{d as f,c as u,r as c,n as V,o as s,a as R,t as T,b as g,w as h,T as de,e as m,_,u as $e,i as He,f as Be,g as ve,h as $,j as d,k as l,l as j,m as se,p as S,q as D,s as Y,v as q,x as pe,y as he,z as De,A as qe,F as E,B as M,C as U,D as Q,E as b,G as xe,H,I as Le,J as X,K as z,L as Z,M as Fe,N as Pe,O as le,P as Se,Q as we,R as ee,S as Oe,U as ze,V as ie,W as Ve,X as Te,Y as Re,Z as je,$ as Ue,a0 as Ge,a1 as We}from"./framework.DAtmm2bd.js";const Ke=f({__name:"VPBadge",props:{text:{},type:{default:"tip"}},setup(e){return(t,n)=>(s(),u("span",{class:V(["VPBadge",e.type])},[c(t.$slots,"default",{},()=>[R(T(e.text),1)])],2))}}),Je={key:0,class:"VPBackdrop"},Ye=f({__name:"VPBackdrop",props:{show:{type:Boolean}},setup(e){return(t,n)=>(s(),g(de,{name:"fade"},{default:h(()=>[e.show?(s(),u("div",Je)):m("",!0)]),_:1}))}}),Qe=_(Ye,[["__scopeId","data-v-bb961fdb"]]),L=$e;function Xe(e,t){let n,o=!1;return()=>{n&&clearTimeout(n),o?n=setTimeout(e,t):(e(),(o=!0)&&setTimeout(()=>o=!1,t))}}function re(e){return e.startsWith("/")?e:`/${e}`}function me(e){const{pathname:t,search:n,hash:o,protocol:a}=new URL(e,"http://a.com");if(He(e)||e.startsWith("#")||!a.startsWith("http")||!Be(t))return e;const{site:i}=L(),r=t.endsWith("/")||t.endsWith(".html")?e:e.replace(/(?:(^\.+)\/)?.*$/,`$1${t.replace(/(\.md)?$/,i.value.cleanUrls?"":".html")}${n}${o}`);return ve(r)}function W({correspondingLink:e=!1}={}){const{site:t,localeIndex:n,page:o,theme:a,hash:i}=L(),r=$(()=>{var p,y;return{label:(p=t.value.locales[n.value])==null?void 0:p.label,link:((y=t.value.locales[n.value])==null?void 0:y.link)||(n.value==="root"?"/":`/${n.value}/`)}});return{localeLinks:$(()=>Object.entries(t.value.locales).flatMap(([p,y])=>r.value.label===y.label?[]:{text:y.label,link:Ze(y.link||(p==="root"?"/":`/${p}/`),a.value.i18nRouting!==!1&&e,o.value.relativePath.slice(r.value.link.length-1),!t.value.cleanUrls)+i.value})),currentLang:r}}function Ze(e,t,n,o){return t?e.replace(/\/$/,"")+re(n.replace(/(^|\/)index\.md$/,"$1").replace(/\.md$/,o?".html":"")):e}const et={class:"NotFound"},tt={class:"code"},nt={class:"title"},ot={class:"quote"},at={class:"action"},st=["href","aria-label"],lt=f({__name:"NotFound",setup(e){const{theme:t}=L(),{currentLang:n}=W();return(o,a)=>{var i,r,v,p,y;return s(),u("div",et,[d("p",tt,T(((i=l(t).notFound)==null?void 0:i.code)??"404"),1),d("h1",nt,T(((r=l(t).notFound)==null?void 0:r.title)??"PAGE NOT FOUND"),1),a[0]||(a[0]=d("div",{class:"divider"},null,-1)),d("blockquote",ot,T(((v=l(t).notFound)==null?void 0:v.quote)??"But if you don't change your direction, and if you keep looking, you may end up where you are heading."),1),d("div",at,[d("a",{class:"link",href:l(ve)(l(n).link),"aria-label":((p=l(t).notFound)==null?void 0:p.linkLabel)??"go to home"},T(((y=l(t).notFound)==null?void 0:y.linkText)??"Take me home"),9,st)])])}}}),it=_(lt,[["__scopeId","data-v-6c65a324"]]);function Ee(e,t){if(Array.isArray(e))return K(e);if(e==null)return[];t=re(t);const n=Object.keys(e).sort((a,i)=>i.split("/").length-a.split("/").length).find(a=>t.startsWith(re(a))),o=n?e[n]:[];return Array.isArray(o)?K(o):K(o.items,o.base)}function rt(e){const t=[];let n=0;for(const o in e){const a=e[o];if(a.items){n=t.push(a);continue}t[n]||t.push({items:[]}),t[n].items.push(a)}return t}function ct(e){const t=[];function n(o){for(const a of o)a.text&&a.link&&t.push({text:a.text,link:a.link,docFooterText:a.docFooterText}),a.items&&n(a.items)}return n(e),t}function ce(e,t){return Array.isArray(t)?t.some(n=>ce(e,n)):j(e,t.link)?!0:t.items?ce(e,t.items):!1}function K(e,t){return[...e].map(n=>{const o={...n},a=o.base||t;return a&&o.link&&(o.link=a+o.link),o.items&&(o.items=K(o.items,a)),o})}function F(){const{frontmatter:e,page:t,theme:n}=L(),o=se("(min-width: 960px)"),a=S(!1),i=$(()=>{const I=n.value.sidebar,C=t.value.relativePath;return I?Ee(I,C):[]}),r=S(i.value);D(i,(I,C)=>{JSON.stringify(I)!==JSON.stringify(C)&&(r.value=i.value)});const v=$(()=>e.value.sidebar!==!1&&r.value.length>0&&e.value.layout!=="home"),p=$(()=>y?e.value.aside==null?n.value.aside==="left":e.value.aside==="left":!1),y=$(()=>e.value.layout==="home"?!1:e.value.aside!=null?!!e.value.aside:n.value.aside!==!1),P=$(()=>v.value&&o.value),k=$(()=>v.value?rt(r.value):[]);function x(){a.value=!0}function w(){a.value=!1}function N(){a.value?w():x()}return{isOpen:a,sidebar:r,sidebarGroups:k,hasSidebar:v,hasAside:y,leftAside:p,isSidebarEnabled:P,open:x,close:w,toggle:N}}function ut(e,t){let n;Y(()=>{n=e.value?document.activeElement:void 0}),q(()=>{window.addEventListener("keyup",o)}),pe(()=>{window.removeEventListener("keyup",o)});function o(a){a.key==="Escape"&&e.value&&(t(),n==null||n.focus())}}function dt(e){const{page:t,hash:n}=L(),o=S(!1),a=$(()=>e.value.collapsed!=null),i=$(()=>!!e.value.link),r=S(!1),v=()=>{r.value=j(t.value.relativePath,e.value.link)};D([t,e,n],v),q(v);const p=$(()=>r.value?!0:e.value.items?ce(t.value.relativePath,e.value.items):!1),y=$(()=>!!(e.value.items&&e.value.items.length));Y(()=>{o.value=!!(a.value&&e.value.collapsed)}),he(()=>{(r.value||p.value)&&(o.value=!1)});function P(){a.value&&(o.value=!o.value)}return{collapsed:o,collapsible:a,isLink:i,isActiveLink:r,hasActiveLink:p,hasChildren:y,toggle:P}}function vt(){const{hasSidebar:e}=F(),t=se("(min-width: 960px)"),n=se("(min-width: 1280px)");return{isAsideEnabled:$(()=>!n.value&&!t.value?!1:e.value?n.value:t.value)}}const pt=/\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/,ue=[];function Ne(e){return typeof e.outline=="object"&&!Array.isArray(e.outline)&&e.outline.label||e.outlineTitle||"On this page"}function fe(e){const t=[...document.querySelectorAll(".VPDoc :where(h1,h2,h3,h4,h5,h6)")].filter(n=>n.id&&n.hasChildNodes()).map(n=>{const o=Number(n.tagName[1]);return{element:n,title:ht(n),link:"#"+n.id,level:o}});return mt(t,e)}function ht(e){let t="";for(const n of e.childNodes)if(n.nodeType===1){if(pt.test(n.className))continue;t+=n.textContent}else n.nodeType===3&&(t+=n.textContent);return t.trim()}function mt(e,t){if(t===!1)return[];const n=(typeof t=="object"&&!Array.isArray(t)?t.level:t)||2,[o,a]=typeof n=="number"?[n,n]:n==="deep"?[2,6]:n;return gt(e,o,a)}function ft(e,t){const{isAsideEnabled:n}=vt(),o=Xe(i,100);let a=null;q(()=>{requestAnimationFrame(i),window.addEventListener("scroll",o)}),De(()=>{r(location.hash)}),pe(()=>{window.removeEventListener("scroll",o)});function i(){if(!n.value)return;const v=window.scrollY,p=window.innerHeight,y=document.body.offsetHeight,P=Math.abs(v+p-y)<1,k=ue.map(({element:w,link:N})=>({link:N,top:bt(w)})).filter(({top:w})=>!Number.isNaN(w)).sort((w,N)=>w.top-N.top);if(!k.length){r(null);return}if(v<1){r(null);return}if(P){r(k[k.length-1].link);return}let x=null;for(const{link:w,top:N}of k){if(N>v+qe()+4)break;x=w}r(x)}function r(v){a&&a.classList.remove("active"),v==null?a=null:a=e.value.querySelector(`a[href="${decodeURIComponent(v)}"]`);const p=a;p?(p.classList.add("active"),t.value.style.top=p.offsetTop+39+"px",t.value.style.opacity="1"):(t.value.style.top="33px",t.value.style.opacity="0")}}function bt(e){let t=0;for(;e!==document.body;){if(e===null)return NaN;t+=e.offsetTop,e=e.offsetParent}return t}function gt(e,t,n){ue.length=0;const o=[],a=[];return e.forEach(i=>{const r={...i,children:[]};let v=a[a.length-1];for(;v&&v.level>=r.level;)a.pop(),v=a[a.length-1];if(r.element.classList.contains("ignore-header")||v&&"shouldIgnore"in v){a.push({level:r.level,shouldIgnore:!0});return}r.level>n||r.level<t||(ue.push({element:r.element,link:r.link}),v?v.children.push(r):o.push(r),a.push(r))}),o}const kt=["href","title"],_t=f({__name:"VPDocOutlineItem",props:{headers:{},root:{type:Boolean}},setup(e){function t({target:n}){const o=n.href.split("#")[1],a=document.getElementById(decodeURIComponent(o));a==null||a.focus({preventScroll:!0})}return(n,o)=>{const a=U("VPDocOutlineItem",!0);return s(),u("ul",{class:V(["VPDocOutlineItem",e.root?"root":"nested"])},[(s(!0),u(E,null,M(e.headers,({children:i,link:r,title:v})=>(s(),u("li",null,[d("a",{class:"outline-link",href:r,onClick:t,title:v},T(v),9,kt),i!=null&&i.length?(s(),g(a,{key:0,headers:i},null,8,["headers"])):m("",!0)]))),256))],2)}}}),Ie=_(_t,[["__scopeId","data-v-31ae0b23"]]),yt={class:"content"},$t={"aria-level":"2",class:"outline-title",id:"doc-outline-aria-label",role:"heading"},xt=f({__name:"VPDocAsideOutline",setup(e){const{frontmatter:t,theme:n}=L(),o=xe([]);Q(()=>{o.value=fe(t.value.outline??n.value.outline)});const a=S(),i=S();return ft(a,i),(r,v)=>(s(),u("nav",{"aria-labelledby":"doc-outline-aria-label",class:V(["VPDocAsideOutline",{"has-outline":o.value.length>0}]),ref_key:"container",ref:a},[d("div",yt,[d("div",{class:"outline-marker",ref_key:"marker",ref:i},null,512),d("div",$t,T(l(Ne)(l(n))),1),b(Ie,{headers:o.value,root:!0},null,8,["headers"])])],2))}}),Lt=_(xt,[["__scopeId","data-v-193759a7"]]),Pt={class:"VPDocAsideCarbonAds"},St=f({__name:"VPDocAsideCarbonAds",props:{carbonAds:{}},setup(e){const t=()=>null;return(n,o)=>(s(),u("div",Pt,[b(l(t),{"carbon-ads":e.carbonAds},null,8,["carbon-ads"])]))}}),wt={class:"VPDocAside"},Vt=f({__name:"VPDocAside",setup(e){const{theme:t}=L();return(n,o)=>(s(),u("div",wt,[c(n.$slots,"aside-top",{},void 0,!0),c(n.$slots,"aside-outline-before",{},void 0,!0),b(Lt),c(n.$slots,"aside-outline-after",{},void 0,!0),o[0]||(o[0]=d("div",{class:"spacer"},null,-1)),c(n.$slots,"aside-ads-before",{},void 0,!0),l(t).carbonAds?(s(),g(St,{key:0,"carbon-ads":l(t).carbonAds},null,8,["carbon-ads"])):m("",!0),c(n.$slots,"aside-ads-after",{},void 0,!0),c(n.$slots,"aside-bottom",{},void 0,!0)]))}}),Tt=_(Vt,[["__scopeId","data-v-31faf8a1"]]);function Et(){const{theme:e,page:t}=L();return $(()=>{const{text:n="Edit this page",pattern:o=""}=e.value.editLink||{};let a;return typeof o=="function"?a=o(t.value):a=o.replace(/:path/g,t.value.filePath),{url:a,text:n}})}function Nt(){const{page:e,theme:t,frontmatter:n}=L();return $(()=>{var y,P,k,x,w,N,I,C;const o=Ee(t.value.sidebar,e.value.relativePath),a=ct(o),i=It(a,A=>A.link.replace(/[?#].*$/,"")),r=i.findIndex(A=>j(e.value.relativePath,A.link)),v=((y=t.value.docFooter)==null?void 0:y.prev)===!1&&!n.value.prev||n.value.prev===!1,p=((P=t.value.docFooter)==null?void 0:P.next)===!1&&!n.value.next||n.value.next===!1;return{prev:v?void 0:{text:(typeof n.value.prev=="string"?n.value.prev:typeof n.value.prev=="object"?n.value.prev.text:void 0)??((k=i[r-1])==null?void 0:k.docFooterText)??((x=i[r-1])==null?void 0:x.text),link:(typeof n.value.prev=="object"?n.value.prev.link:void 0)??((w=i[r-1])==null?void 0:w.link)},next:p?void 0:{text:(typeof n.value.next=="string"?n.value.next:typeof n.value.next=="object"?n.value.next.text:void 0)??((N=i[r+1])==null?void 0:N.docFooterText)??((I=i[r+1])==null?void 0:I.text),link:(typeof n.value.next=="object"?n.value.next.link:void 0)??((C=i[r+1])==null?void 0:C.link)}}})}function It(e,t){const n=new Set;return e.filter(o=>{const a=t(o);return n.has(a)?!1:n.add(a)})}const B=f({__name:"VPLink",props:{tag:{},href:{},noIcon:{type:Boolean},target:{},rel:{}},setup(e){const t=e,n=$(()=>t.tag??(t.href?"a":"span")),o=$(()=>t.href&&Le.test(t.href)||t.target==="_blank");return(a,i)=>(s(),g(H(n.value),{class:V(["VPLink",{link:e.href,"vp-external-link-icon":o.value,"no-icon":e.noIcon}]),href:e.href?l(me)(e.href):void 0,target:e.target??(o.value?"_blank":void 0),rel:e.rel??(o.value?"noreferrer":void 0)},{default:h(()=>[c(a.$slots,"default")]),_:3},8,["class","href","target","rel"]))}}),Mt={class:"VPLastUpdated"},Ct=["datetime"],At=f({__name:"VPDocFooterLastUpdated",setup(e){const{theme:t,page:n,lang:o}=L(),a=$(()=>new Date(n.value.lastUpdated)),i=$(()=>a.value.toISOString()),r=S("");return q(()=>{Y(()=>{var v,p,y;r.value=new Intl.DateTimeFormat((p=(v=t.value.lastUpdated)==null?void 0:v.formatOptions)!=null&&p.forceLocale?o.value:void 0,((y=t.value.lastUpdated)==null?void 0:y.formatOptions)??{dateStyle:"short",timeStyle:"short"}).format(a.value)})}),(v,p)=>{var y;return s(),u("p",Mt,[R(T(((y=l(t).lastUpdated)==null?void 0:y.text)||l(t).lastUpdatedText||"Last updated")+": ",1),d("time",{datetime:i.value},T(r.value),9,Ct)])}}}),Ht=_(At,[["__scopeId","data-v-11237aec"]]),Bt={key:0,class:"VPDocFooter"},Dt={key:0,class:"edit-info"},qt={key:0,class:"edit-link"},Ft={key:1,class:"last-updated"},Ot={key:1,class:"prev-next","aria-labelledby":"doc-footer-aria-label"},zt={class:"pager"},Rt=["innerHTML"],jt=["innerHTML"],Ut={class:"pager"},Gt=["innerHTML"],Wt=["innerHTML"],Kt=f({__name:"VPDocFooter",setup(e){const{theme:t,page:n,frontmatter:o}=L(),a=Et(),i=Nt(),r=$(()=>t.value.editLink&&o.value.editLink!==!1),v=$(()=>n.value.lastUpdated),p=$(()=>r.value||v.value||i.value.prev||i.value.next);return(y,P)=>{var k,x,w,N;return p.value?(s(),u("footer",Bt,[c(y.$slots,"doc-footer-before",{},void 0,!0),r.value||v.value?(s(),u("div",Dt,[r.value?(s(),u("div",qt,[b(B,{class:"edit-link-button",href:l(a).url,"no-icon":!0},{default:h(()=>[P[0]||(P[0]=d("span",{class:"vpi-square-pen edit-link-icon"},null,-1)),R(" "+T(l(a).text),1)]),_:1},8,["href"])])):m("",!0),v.value?(s(),u("div",Ft,[b(Ht)])):m("",!0)])):m("",!0),(k=l(i).prev)!=null&&k.link||(x=l(i).next)!=null&&x.link?(s(),u("nav",Ot,[P[1]||(P[1]=d("span",{class:"visually-hidden",id:"doc-footer-aria-label"},"Pager",-1)),d("div",zt,[(w=l(i).prev)!=null&&w.link?(s(),g(B,{key:0,class:"pager-link prev",href:l(i).prev.link},{default:h(()=>{var I;return[d("span",{class:"desc",innerHTML:((I=l(t).docFooter)==null?void 0:I.prev)||"Previous page"},null,8,Rt),d("span",{class:"title",innerHTML:l(i).prev.text},null,8,jt)]}),_:1},8,["href"])):m("",!0)]),d("div",Ut,[(N=l(i).next)!=null&&N.link?(s(),g(B,{key:0,class:"pager-link next",href:l(i).next.link},{default:h(()=>{var I;return[d("span",{class:"desc",innerHTML:((I=l(t).docFooter)==null?void 0:I.next)||"Next page"},null,8,Gt),d("span",{class:"title",innerHTML:l(i).next.text},null,8,Wt)]}),_:1},8,["href"])):m("",!0)])])):m("",!0)])):m("",!0)}}}),Jt=_(Kt,[["__scopeId","data-v-8d377439"]]),Yt={class:"container"},Qt={class:"aside-container"},Xt={class:"aside-content"},Zt={class:"content"},en={class:"content-container"},tn={class:"main"},nn=f({__name:"VPDoc",setup(e){const{theme:t}=L(),n=X(),{hasSidebar:o,hasAside:a,leftAside:i}=F(),r=$(()=>n.path.replace(/[./]+/g,"_").replace(/_html$/,""));return(v,p)=>{const y=U("Content");return s(),u("div",{class:V(["VPDoc",{"has-sidebar":l(o),"has-aside":l(a)}])},[c(v.$slots,"doc-top",{},void 0,!0),d("div",Yt,[l(a)?(s(),u("div",{key:0,class:V(["aside",{"left-aside":l(i)}])},[p[0]||(p[0]=d("div",{class:"aside-curtain"},null,-1)),d("div",Qt,[d("div",Xt,[b(Tt,null,{"aside-top":h(()=>[c(v.$slots,"aside-top",{},void 0,!0)]),"aside-bottom":h(()=>[c(v.$slots,"aside-bottom",{},void 0,!0)]),"aside-outline-before":h(()=>[c(v.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":h(()=>[c(v.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":h(()=>[c(v.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":h(()=>[c(v.$slots,"aside-ads-after",{},void 0,!0)]),_:3})])])],2)):m("",!0),d("div",Zt,[d("div",en,[c(v.$slots,"doc-before",{},void 0,!0),d("main",tn,[b(y,{class:V(["vp-doc",[r.value,l(t).externalLinkIcon&&"external-link-icon-enabled"]])},null,8,["class"])]),b(Jt,null,{"doc-footer-before":h(()=>[c(v.$slots,"doc-footer-before",{},void 0,!0)]),_:3}),c(v.$slots,"doc-after",{},void 0,!0)])])]),c(v.$slots,"doc-bottom",{},void 0,!0)],2)}}}),on=_(nn,[["__scopeId","data-v-aeae1906"]]),an=f({__name:"VPButton",props:{tag:{},size:{default:"medium"},theme:{default:"brand"},text:{},href:{},target:{},rel:{}},setup(e){const t=e,n=$(()=>t.href&&Le.test(t.href)),o=$(()=>t.tag||(t.href?"a":"button"));return(a,i)=>(s(),g(H(o.value),{class:V(["VPButton",[e.size,e.theme]]),href:e.href?l(me)(e.href):void 0,target:t.target??(n.value?"_blank":void 0),rel:t.rel??(n.value?"noreferrer":void 0)},{default:h(()=>[R(T(e.text),1)]),_:1},8,["class","href","target","rel"]))}}),sn=_(an,[["__scopeId","data-v-119026a6"]]),ln=["src","alt"],rn=f({inheritAttrs:!1,__name:"VPImage",props:{image:{},alt:{}},setup(e){return(t,n)=>{const o=U("VPImage",!0);return e.image?(s(),u(E,{key:0},[typeof e.image=="string"||"src"in e.image?(s(),u("img",z({key:0,class:"VPImage"},typeof e.image=="string"?t.$attrs:{...e.image,...t.$attrs},{src:l(ve)(typeof e.image=="string"?e.image:e.image.src),alt:e.alt??(typeof e.image=="string"?"":e.image.alt||"")}),null,16,ln)):(s(),u(E,{key:1},[b(o,z({class:"dark",image:e.image.dark,alt:e.image.alt},t.$attrs),null,16,["image","alt"]),b(o,z({class:"light",image:e.image.light,alt:e.image.alt},t.$attrs),null,16,["image","alt"])],64))],64)):m("",!0)}}}),J=_(rn,[["__scopeId","data-v-98e84601"]]),cn={class:"container"},un={class:"main"},dn={class:"heading"},vn=["innerHTML"],pn=["innerHTML"],hn=["innerHTML"],mn={key:0,class:"actions"},fn={key:0,class:"image"},bn={class:"image-container"},gn=f({__name:"VPHero",props:{name:{},text:{},tagline:{},image:{},actions:{}},setup(e){const t=Z("hero-image-slot-exists");return(n,o)=>(s(),u("div",{class:V(["VPHero",{"has-image":e.image||l(t)}])},[d("div",cn,[d("div",un,[c(n.$slots,"home-hero-info-before",{},void 0,!0),c(n.$slots,"home-hero-info",{},()=>[d("h1",dn,[e.name?(s(),u("span",{key:0,innerHTML:e.name,class:"name clip"},null,8,vn)):m("",!0),e.text?(s(),u("span",{key:1,innerHTML:e.text,class:"text"},null,8,pn)):m("",!0)]),e.tagline?(s(),u("p",{key:0,innerHTML:e.tagline,class:"tagline"},null,8,hn)):m("",!0)],!0),c(n.$slots,"home-hero-info-after",{},void 0,!0),e.actions?(s(),u("div",mn,[(s(!0),u(E,null,M(e.actions,a=>(s(),u("div",{key:a.link,class:"action"},[b(sn,{tag:"a",size:"medium",theme:a.theme,text:a.text,href:a.link,target:a.target,rel:a.rel},null,8,["theme","text","href","target","rel"])]))),128))])):m("",!0),c(n.$slots,"home-hero-actions-after",{},void 0,!0)]),e.image||l(t)?(s(),u("div",fn,[d("div",bn,[o[0]||(o[0]=d("div",{class:"image-bg"},null,-1)),c(n.$slots,"home-hero-image",{},()=>[e.image?(s(),g(J,{key:0,class:"image-src",image:e.image},null,8,["image"])):m("",!0)],!0)])])):m("",!0)])],2))}}),kn=_(gn,[["__scopeId","data-v-6e0c4335"]]),_n=f({__name:"VPHomeHero",setup(e){const{frontmatter:t}=L();return(n,o)=>l(t).hero?(s(),g(kn,{key:0,class:"VPHomeHero",name:l(t).hero.name,text:l(t).hero.text,tagline:l(t).hero.tagline,image:l(t).hero.image,actions:l(t).hero.actions},{"home-hero-info-before":h(()=>[c(n.$slots,"home-hero-info-before")]),"home-hero-info":h(()=>[c(n.$slots,"home-hero-info")]),"home-hero-info-after":h(()=>[c(n.$slots,"home-hero-info-after")]),"home-hero-actions-after":h(()=>[c(n.$slots,"home-hero-actions-after")]),"home-hero-image":h(()=>[c(n.$slots,"home-hero-image")]),_:3},8,["name","text","tagline","image","actions"])):m("",!0)}}),yn={class:"box"},$n={key:0,class:"icon"},xn=["innerHTML"],Ln=["innerHTML"],Pn=["innerHTML"],Sn={key:4,class:"link-text"},wn={class:"link-text-value"},Vn=f({__name:"VPFeature",props:{icon:{},title:{},details:{},link:{},linkText:{},rel:{},target:{}},setup(e){return(t,n)=>(s(),g(B,{class:"VPFeature",href:e.link,rel:e.rel,target:e.target,"no-icon":!0,tag:e.link?"a":"div"},{default:h(()=>[d("article",yn,[typeof e.icon=="object"&&e.icon.wrap?(s(),u("div",$n,[b(J,{image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,["image","alt","height","width"])])):typeof e.icon=="object"?(s(),g(J,{key:1,image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,["image","alt","height","width"])):e.icon?(s(),u("div",{key:2,class:"icon",innerHTML:e.icon},null,8,xn)):m("",!0),d("h2",{class:"title",innerHTML:e.title},null,8,Ln),e.details?(s(),u("p",{key:3,class:"details",innerHTML:e.details},null,8,Pn)):m("",!0),e.linkText?(s(),u("div",Sn,[d("p",wn,[R(T(e.linkText)+" ",1),n[0]||(n[0]=d("span",{class:"vpi-arrow-right link-text-icon"},null,-1))])])):m("",!0)])]),_:1},8,["href","rel","target","tag"]))}}),Tn=_(Vn,[["__scopeId","data-v-5f2589d3"]]),En={key:0,class:"VPFeatures"},Nn={class:"container"},In={class:"items"},Mn=f({__name:"VPFeatures",props:{features:{}},setup(e){const t=e,n=$(()=>{const o=t.features.length;if(o){if(o===2)return"grid-2";if(o===3)return"grid-3";if(o%3===0)return"grid-6";if(o>3)return"grid-4"}else return});return(o,a)=>e.features?(s(),u("div",En,[d("div",Nn,[d("div",In,[(s(!0),u(E,null,M(e.features,i=>(s(),u("div",{key:i.title,class:V(["item",[n.value]])},[b(Tn,{icon:i.icon,title:i.title,details:i.details,link:i.link,"link-text":i.linkText,rel:i.rel,target:i.target},null,8,["icon","title","details","link","link-text","rel","target"])],2))),128))])])])):m("",!0)}}),Cn=_(Mn,[["__scopeId","data-v-6e7dfb55"]]),An=f({__name:"VPHomeFeatures",setup(e){const{frontmatter:t}=L();return(n,o)=>l(t).features?(s(),g(Cn,{key:0,class:"VPHomeFeatures",features:l(t).features},null,8,["features"])):m("",!0)}}),Hn=f({__name:"VPHomeContent",setup(e){const{width:t}=Fe({initialWidth:0,includeScrollbar:!1});return(n,o)=>(s(),u("div",{class:"vp-doc container",style:Pe(l(t)?{"--vp-offset":`calc(50% - ${l(t)/2}px)`}:{})},[c(n.$slots,"default",{},void 0,!0)],4))}}),Bn=_(Hn,[["__scopeId","data-v-d4c41bbd"]]),Dn=f({__name:"VPHome",setup(e){const{frontmatter:t,theme:n}=L();return(o,a)=>{const i=U("Content");return s(),u("div",{class:V(["VPHome",{"external-link-icon-enabled":l(n).externalLinkIcon}])},[c(o.$slots,"home-hero-before",{},void 0,!0),b(_n,null,{"home-hero-info-before":h(()=>[c(o.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":h(()=>[c(o.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":h(()=>[c(o.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":h(()=>[c(o.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":h(()=>[c(o.$slots,"home-hero-image",{},void 0,!0)]),_:3}),c(o.$slots,"home-hero-after",{},void 0,!0),c(o.$slots,"home-features-before",{},void 0,!0),b(An),c(o.$slots,"home-features-after",{},void 0,!0),l(t).markdownStyles!==!1?(s(),g(Bn,{key:0},{default:h(()=>[b(i)]),_:1})):(s(),g(i,{key:1}))],2)}}}),qn=_(Dn,[["__scopeId","data-v-1ab7b42a"]]),Fn={},On={class:"VPPage"};function zn(e,t){const n=U("Content");return s(),u("div",On,[c(e.$slots,"page-top"),b(n),c(e.$slots,"page-bottom")])}const Rn=_(Fn,[["render",zn]]),jn=f({__name:"VPContent",setup(e){const{page:t,frontmatter:n}=L(),{hasSidebar:o}=F();return(a,i)=>(s(),u("div",{class:V(["VPContent",{"has-sidebar":l(o),"is-home":l(n).layout==="home"}]),id:"VPContent"},[l(t).isNotFound?c(a.$slots,"not-found",{},()=>[b(it)],!0,0):l(n).layout==="page"?(s(),g(Rn,{key:1},{"page-top":h(()=>[c(a.$slots,"page-top",{},void 0,!0)]),"page-bottom":h(()=>[c(a.$slots,"page-bottom",{},void 0,!0)]),_:3})):l(n).layout==="home"?(s(),g(qn,{key:2},{"home-hero-before":h(()=>[c(a.$slots,"home-hero-before",{},void 0,!0)]),"home-hero-info-before":h(()=>[c(a.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":h(()=>[c(a.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":h(()=>[c(a.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":h(()=>[c(a.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":h(()=>[c(a.$slots,"home-hero-image",{},void 0,!0)]),"home-hero-after":h(()=>[c(a.$slots,"home-hero-after",{},void 0,!0)]),"home-features-before":h(()=>[c(a.$slots,"home-features-before",{},void 0,!0)]),"home-features-after":h(()=>[c(a.$slots,"home-features-after",{},void 0,!0)]),_:3})):l(n).layout&&l(n).layout!=="doc"?(s(),g(H(l(n).layout),{key:3})):(s(),g(on,{key:4},{"doc-top":h(()=>[c(a.$slots,"doc-top",{},void 0,!0)]),"doc-bottom":h(()=>[c(a.$slots,"doc-bottom",{},void 0,!0)]),"doc-footer-before":h(()=>[c(a.$slots,"doc-footer-before",{},void 0,!0)]),"doc-before":h(()=>[c(a.$slots,"doc-before",{},void 0,!0)]),"doc-after":h(()=>[c(a.$slots,"doc-after",{},void 0,!0)]),"aside-top":h(()=>[c(a.$slots,"aside-top",{},void 0,!0)]),"aside-outline-before":h(()=>[c(a.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":h(()=>[c(a.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":h(()=>[c(a.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":h(()=>[c(a.$slots,"aside-ads-after",{},void 0,!0)]),"aside-bottom":h(()=>[c(a.$slots,"aside-bottom",{},void 0,!0)]),_:3}))],2))}}),Un=_(jn,[["__scopeId","data-v-784fa687"]]),Gn={class:"container"},Wn=["innerHTML"],Kn=["innerHTML"],Jn=f({__name:"VPFooter",setup(e){const{theme:t,frontmatter:n}=L(),{hasSidebar:o}=F();return(a,i)=>l(t).footer&&l(n).footer!==!1?(s(),u("footer",{key:0,class:V(["VPFooter",{"has-sidebar":l(o)}])},[d("div",Gn,[l(t).footer.message?(s(),u("p",{key:0,class:"message",innerHTML:l(t).footer.message},null,8,Wn)):m("",!0),l(t).footer.copyright?(s(),u("p",{key:1,class:"copyright",innerHTML:l(t).footer.copyright},null,8,Kn)):m("",!0)])],2)):m("",!0)}}),Yn=_(Jn,[["__scopeId","data-v-8fba6750"]]);function Qn(){const{theme:e,frontmatter:t}=L(),n=xe([]),o=$(()=>n.value.length>0);return Q(()=>{n.value=fe(t.value.outline??e.value.outline)}),{headers:n,hasLocalNav:o}}const Xn={class:"menu-text"},Zn={class:"header"},eo={class:"outline"},to=f({__name:"VPLocalNavOutlineDropdown",props:{headers:{},navHeight:{}},setup(e){const t=e,{theme:n}=L(),o=S(!1),a=S(0),i=S(),r=S();function v(k){var x;(x=i.value)!=null&&x.contains(k.target)||(o.value=!1)}D(o,k=>{if(k){document.addEventListener("click",v);return}document.removeEventListener("click",v)}),le("Escape",()=>{o.value=!1}),Q(()=>{o.value=!1});function p(){o.value=!o.value,a.value=window.innerHeight+Math.min(window.scrollY-t.navHeight,0)}function y(k){k.target.classList.contains("outline-link")&&(r.value&&(r.value.style.transition="none"),Se(()=>{o.value=!1}))}function P(){o.value=!1,window.scrollTo({top:0,left:0,behavior:"smooth"})}return(k,x)=>(s(),u("div",{class:"VPLocalNavOutlineDropdown",style:Pe({"--vp-vh":a.value+"px"}),ref_key:"main",ref:i},[e.headers.length>0?(s(),u("button",{key:0,onClick:p,class:V({open:o.value})},[d("span",Xn,T(l(Ne)(l(n))),1),x[0]||(x[0]=d("span",{class:"vpi-chevron-right icon"},null,-1))],2)):(s(),u("button",{key:1,onClick:P},T(l(n).returnToTopLabel||"Return to top"),1)),b(de,{name:"flyout"},{default:h(()=>[o.value?(s(),u("div",{key:0,ref_key:"items",ref:r,class:"items",onClick:y},[d("div",Zn,[d("a",{class:"top-link",href:"#",onClick:P},T(l(n).returnToTopLabel||"Return to top"),1)]),d("div",eo,[b(Ie,{headers:e.headers},null,8,["headers"])])],512)):m("",!0)]),_:1})],4))}}),no=_(to,[["__scopeId","data-v-2d6e9a19"]]),oo={class:"container"},ao=["aria-expanded"],so={class:"menu-text"},lo=f({__name:"VPLocalNav",props:{open:{type:Boolean}},emits:["open-menu"],setup(e){const{theme:t,frontmatter:n}=L(),{hasSidebar:o}=F(),{headers:a}=Qn(),{y:i}=we(),r=S(0);q(()=>{r.value=parseInt(getComputedStyle(document.documentElement).getPropertyValue("--vp-nav-height"))}),Q(()=>{a.value=fe(n.value.outline??t.value.outline)});const v=$(()=>a.value.length===0),p=$(()=>v.value&&!o.value),y=$(()=>({VPLocalNav:!0,"has-sidebar":o.value,empty:v.value,fixed:p.value}));return(P,k)=>l(n).layout!=="home"&&(!p.value||l(i)>=r.value)?(s(),u("div",{key:0,class:V(y.value)},[d("div",oo,[l(o)?(s(),u("button",{key:0,class:"menu","aria-expanded":e.open,"aria-controls":"VPSidebarNav",onClick:k[0]||(k[0]=x=>P.$emit("open-menu"))},[k[1]||(k[1]=d("span",{class:"vpi-align-left menu-icon"},null,-1)),d("span",so,T(l(t).sidebarMenuLabel||"Menu"),1)],8,ao)):m("",!0),b(no,{headers:l(a),navHeight:r.value},null,8,["headers","navHeight"])])],2)):m("",!0)}}),io=_(lo,[["__scopeId","data-v-2be64783"]]);function ro(){const e=S(!1);function t(){e.value=!0,window.addEventListener("resize",a)}function n(){e.value=!1,window.removeEventListener("resize",a)}function o(){e.value?n():t()}function a(){window.outerWidth>=768&&n()}const i=X();return D(()=>i.path,n),{isScreenOpen:e,openScreen:t,closeScreen:n,toggleScreen:o}}const co={},uo={class:"VPSwitch",type:"button",role:"switch"},vo={class:"check"},po={key:0,class:"icon"};function ho(e,t){return s(),u("button",uo,[d("span",vo,[e.$slots.default?(s(),u("span",po,[c(e.$slots,"default",{},void 0,!0)])):m("",!0)])])}const mo=_(co,[["render",ho],["__scopeId","data-v-013dc302"]]),fo=f({__name:"VPSwitchAppearance",setup(e){const{isDark:t,theme:n}=L(),o=Z("toggle-appearance",()=>{t.value=!t.value}),a=S("");return he(()=>{a.value=t.value?n.value.lightModeSwitchTitle||"Switch to light theme":n.value.darkModeSwitchTitle||"Switch to dark theme"}),(i,r)=>(s(),g(mo,{title:a.value,class:"VPSwitchAppearance","aria-checked":l(t),onClick:l(o)},{default:h(()=>[...r[0]||(r[0]=[d("span",{class:"vpi-sun sun"},null,-1),d("span",{class:"vpi-moon moon"},null,-1)])]),_:1},8,["title","aria-checked","onClick"]))}}),be=_(fo,[["__scopeId","data-v-3925aeef"]]),bo={key:0,class:"VPNavBarAppearance"},go=f({__name:"VPNavBarAppearance",setup(e){const{site:t}=L();return(n,o)=>l(t).appearance&&l(t).appearance!=="force-dark"&&l(t).appearance!=="force-auto"?(s(),u("div",bo,[b(be)])):m("",!0)}}),ko=_(go,[["__scopeId","data-v-0600ba64"]]),ge=S();let Me=!1,ae=0;function _o(e){const t=S(!1);if(ee){!Me&&yo(),ae++;const n=D(ge,o=>{var a,i,r;o===e.el.value||(a=e.el.value)!=null&&a.contains(o)?(t.value=!0,(i=e.onFocus)==null||i.call(e)):(t.value=!1,(r=e.onBlur)==null||r.call(e))});pe(()=>{n(),ae--,ae||$o()})}return Oe(t)}function yo(){document.addEventListener("focusin",Ce),Me=!0,ge.value=document.activeElement}function $o(){document.removeEventListener("focusin",Ce)}function Ce(){ge.value=document.activeElement}const xo={class:"VPMenuLink"},Lo=["innerHTML"],Po=f({__name:"VPMenuLink",props:{item:{}},setup(e){const{page:t}=L();return(n,o)=>(s(),u("div",xo,[b(B,{class:V({active:l(j)(l(t).relativePath,e.item.activeMatch||e.item.link,!!e.item.activeMatch)}),href:e.item.link,target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon},{default:h(()=>[d("span",{innerHTML:e.item.text},null,8,Lo)]),_:1},8,["class","href","target","rel","no-icon"])]))}}),te=_(Po,[["__scopeId","data-v-b3e16408"]]),So={class:"VPMenuGroup"},wo={key:0,class:"title"},Vo=f({__name:"VPMenuGroup",props:{text:{},items:{}},setup(e){return(t,n)=>(s(),u("div",So,[e.text?(s(),u("p",wo,T(e.text),1)):m("",!0),(s(!0),u(E,null,M(e.items,o=>(s(),u(E,null,["link"in o?(s(),g(te,{key:0,item:o},null,8,["item"])):m("",!0)],64))),256))]))}}),To=_(Vo,[["__scopeId","data-v-ef60b44d"]]),Eo={class:"VPMenu"},No={key:0,class:"items"},Io=f({__name:"VPMenu",props:{items:{}},setup(e){return(t,n)=>(s(),u("div",Eo,[e.items?(s(),u("div",No,[(s(!0),u(E,null,M(e.items,o=>(s(),u(E,{key:JSON.stringify(o)},["link"in o?(s(),g(te,{key:0,item:o},null,8,["item"])):"component"in o?(s(),g(H(o.component),z({key:1,ref_for:!0},o.props),null,16)):(s(),g(To,{key:2,text:o.text,items:o.items},null,8,["text","items"]))],64))),128))])):m("",!0),c(t.$slots,"default",{},void 0,!0)]))}}),Mo=_(Io,[["__scopeId","data-v-57499807"]]),Co=["aria-expanded","aria-label"],Ao={key:0,class:"text"},Ho=["innerHTML"],Bo={key:1,class:"vpi-more-horizontal icon"},Do={class:"menu"},qo=f({__name:"VPFlyout",props:{icon:{},button:{},label:{},items:{}},setup(e){const t=S(!1),n=S();_o({el:n,onBlur:o});function o(){t.value=!1}return(a,i)=>(s(),u("div",{class:"VPFlyout",ref_key:"el",ref:n,onMouseenter:i[1]||(i[1]=r=>t.value=!0),onMouseleave:i[2]||(i[2]=r=>t.value=!1)},[d("button",{type:"button",class:"button","aria-haspopup":"true","aria-expanded":t.value,"aria-label":e.label,onClick:i[0]||(i[0]=r=>t.value=!t.value)},[e.button||e.icon?(s(),u("span",Ao,[e.icon?(s(),u("span",{key:0,class:V([e.icon,"option-icon"])},null,2)):m("",!0),e.button?(s(),u("span",{key:1,innerHTML:e.button},null,8,Ho)):m("",!0),i[3]||(i[3]=d("span",{class:"vpi-chevron-down text-icon"},null,-1))])):(s(),u("span",Bo))],8,Co),d("div",Do,[b(Mo,{items:e.items},{default:h(()=>[c(a.$slots,"default",{},void 0,!0)]),_:3},8,["items"])])],544))}}),ke=_(qo,[["__scopeId","data-v-aedd790b"]]),Fo=["href","aria-label","innerHTML"],Oo=f({__name:"VPSocialLink",props:{icon:{},link:{},ariaLabel:{}},setup(e){const t=e,n=S();q(async()=>{var i;await Se();const a=(i=n.value)==null?void 0:i.children[0];a instanceof HTMLElement&&a.className.startsWith("vpi-social-")&&(getComputedStyle(a).maskImage||getComputedStyle(a).webkitMaskImage)==="none"&&a.style.setProperty("--icon",`url('https://api.iconify.design/simple-icons/${t.icon}.svg')`)});const o=$(()=>typeof t.icon=="object"?t.icon.svg:`<span class="vpi-social-${t.icon}"></span>`);return(a,i)=>(s(),u("a",{ref_key:"el",ref:n,class:"VPSocialLink no-icon",href:e.link,"aria-label":e.ariaLabel??(typeof e.icon=="string"?e.icon:""),target:"_blank",rel:"noopener",innerHTML:o.value},null,8,Fo))}}),zo=_(Oo,[["__scopeId","data-v-2d751480"]]),Ro={class:"VPSocialLinks"},jo=f({__name:"VPSocialLinks",props:{links:{}},setup(e){return(t,n)=>(s(),u("div",Ro,[(s(!0),u(E,null,M(e.links,({link:o,icon:a,ariaLabel:i})=>(s(),g(zo,{key:o,icon:a,link:o,ariaLabel:i},null,8,["icon","link","ariaLabel"]))),128))]))}}),_e=_(jo,[["__scopeId","data-v-ab2e459e"]]),Uo={key:0,class:"group translations"},Go={class:"trans-title"},Wo={key:1,class:"group"},Ko={class:"item appearance"},Jo={class:"label"},Yo={class:"appearance-action"},Qo={key:2,class:"group"},Xo={class:"item social-links"},Zo=f({__name:"VPNavBarExtra",setup(e){const{site:t,theme:n}=L(),{localeLinks:o,currentLang:a}=W({correspondingLink:!0}),i=$(()=>o.value.length&&a.value.label||t.value.appearance||n.value.socialLinks);return(r,v)=>i.value?(s(),g(ke,{key:0,class:"VPNavBarExtra",label:"extra navigation"},{default:h(()=>[l(o).length&&l(a).label?(s(),u("div",Uo,[d("p",Go,T(l(a).label),1),(s(!0),u(E,null,M(l(o),p=>(s(),g(te,{key:p.link,item:p},null,8,["item"]))),128))])):m("",!0),l(t).appearance&&l(t).appearance!=="force-dark"&&l(t).appearance!=="force-auto"?(s(),u("div",Wo,[d("div",Ko,[d("p",Jo,T(l(n).darkModeSwitchLabel||"Appearance"),1),d("div",Yo,[b(be)])])])):m("",!0),l(n).socialLinks?(s(),u("div",Qo,[d("div",Xo,[b(_e,{class:"social-links-list",links:l(n).socialLinks},null,8,["links"])])])):m("",!0)]),_:1})):m("",!0)}}),ea=_(Zo,[["__scopeId","data-v-7afd4188"]]),ta=["aria-expanded"],na=f({__name:"VPNavBarHamburger",props:{active:{type:Boolean}},emits:["click"],setup(e){return(t,n)=>(s(),u("button",{type:"button",class:V(["VPNavBarHamburger",{active:e.active}]),"aria-label":"mobile navigation","aria-expanded":e.active,"aria-controls":"VPNavScreen",onClick:n[0]||(n[0]=o=>t.$emit("click"))},[...n[1]||(n[1]=[d("span",{class:"container"},[d("span",{class:"top"}),d("span",{class:"middle"}),d("span",{class:"bottom"})],-1)])],10,ta))}}),oa=_(na,[["__scopeId","data-v-323ee02b"]]),aa=["innerHTML"],sa=f({__name:"VPNavBarMenuLink",props:{item:{}},setup(e){const{page:t}=L();return(n,o)=>(s(),g(B,{class:V({VPNavBarMenuLink:!0,active:l(j)(l(t).relativePath,e.item.activeMatch||e.item.link,!!e.item.activeMatch)}),href:e.item.link,target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,tabindex:"0"},{default:h(()=>[d("span",{innerHTML:e.item.text},null,8,aa)]),_:1},8,["class","href","target","rel","no-icon"]))}}),la=_(sa,[["__scopeId","data-v-c845d1fc"]]),ia=f({__name:"VPNavBarMenuGroup",props:{item:{}},setup(e){const t=e,{page:n}=L(),o=i=>"component"in i?!1:"link"in i?j(n.value.relativePath,i.link,!!t.item.activeMatch):i.items.some(o),a=$(()=>o(t.item));return(i,r)=>(s(),g(ke,{class:V({VPNavBarMenuGroup:!0,active:l(j)(l(n).relativePath,e.item.activeMatch,!!e.item.activeMatch)||a.value}),button:e.item.text,items:e.item.items},null,8,["class","button","items"]))}}),ra={key:0,"aria-labelledby":"main-nav-aria-label",class:"VPNavBarMenu"},ca=f({__name:"VPNavBarMenu",setup(e){const{theme:t}=L();return(n,o)=>l(t).nav?(s(),u("nav",ra,[o[0]||(o[0]=d("span",{id:"main-nav-aria-label",class:"visually-hidden"}," Main Navigation ",-1)),(s(!0),u(E,null,M(l(t).nav,a=>(s(),u(E,{key:JSON.stringify(a)},["link"in a?(s(),g(la,{key:0,item:a},null,8,["item"])):"component"in a?(s(),g(H(a.component),z({key:1,ref_for:!0},a.props),null,16)):(s(),g(ia,{key:2,item:a},null,8,["item"]))],64))),128))])):m("",!0)}}),ua=_(ca,[["__scopeId","data-v-c8fba9da"]]);function da(e){const{localeIndex:t,theme:n}=L();function o(a){var N,I,C;const i=a.split("."),r=(N=n.value.search)==null?void 0:N.options,v=r&&typeof r=="object",p=v&&((C=(I=r.locales)==null?void 0:I[t.value])==null?void 0:C.translations)||null,y=v&&r.translations||null;let P=p,k=y,x=e;const w=i.pop();for(const A of i){let O=null;const G=x==null?void 0:x[A];G&&(O=x=G);const ne=k==null?void 0:k[A];ne&&(O=k=ne);const oe=P==null?void 0:P[A];oe&&(O=P=oe),G||(x=O),ne||(k=O),oe||(P=O)}return(P==null?void 0:P[w])??(k==null?void 0:k[w])??(x==null?void 0:x[w])??""}return o}const va=["aria-label"],pa={class:"DocSearch-Button-Container"},ha={class:"DocSearch-Button-Placeholder"},ye=f({__name:"VPNavBarSearchButton",setup(e){const n=da({button:{buttonText:"Search",buttonAriaLabel:"Search"}});return(o,a)=>(s(),u("button",{type:"button",class:"DocSearch DocSearch-Button","aria-label":l(n)("button.buttonAriaLabel")},[d("span",pa,[a[0]||(a[0]=d("span",{class:"vp-icon DocSearch-Search-Icon"},null,-1)),d("span",ha,T(l(n)("button.buttonText")),1)]),a[1]||(a[1]=d("span",{class:"DocSearch-Button-Keys"},[d("kbd",{class:"DocSearch-Button-Key"}),d("kbd",{class:"DocSearch-Button-Key"},"K")],-1))],8,va))}}),ma={class:"VPNavBarSearch"},fa={id:"local-search"},ba={key:1,id:"docsearch"},ga=f({__name:"VPNavBarSearch",setup(e){const t=ze(()=>ie(()=>import("./VPLocalSearchBox.06dOPlWD.js"),__vite__mapDeps([0,1]))),n=()=>null,{theme:o}=L(),a=S(!1),i=S(!1);q(()=>{});function r(){a.value||(a.value=!0,setTimeout(v,16))}function v(){const k=new Event("keydown");k.key="k",k.metaKey=!0,window.dispatchEvent(k),setTimeout(()=>{document.querySelector(".DocSearch-Modal")||v()},16)}function p(k){const x=k.target,w=x.tagName;return x.isContentEditable||w==="INPUT"||w==="SELECT"||w==="TEXTAREA"}const y=S(!1);le("k",k=>{(k.ctrlKey||k.metaKey)&&(k.preventDefault(),y.value=!0)}),le("/",k=>{p(k)||(k.preventDefault(),y.value=!0)});const P="local";return(k,x)=>{var w;return s(),u("div",ma,[l(P)==="local"?(s(),u(E,{key:0},[y.value?(s(),g(l(t),{key:0,onClose:x[0]||(x[0]=N=>y.value=!1)})):m("",!0),d("div",fa,[b(ye,{onClick:x[1]||(x[1]=N=>y.value=!0)})])],64)):l(P)==="algolia"?(s(),u(E,{key:1},[a.value?(s(),g(l(n),{key:0,algolia:((w=l(o).search)==null?void 0:w.options)??l(o).algolia,onVnodeBeforeMount:x[2]||(x[2]=N=>i.value=!0)},null,8,["algolia"])):m("",!0),i.value?m("",!0):(s(),u("div",ba,[b(ye,{onClick:r})]))],64)):m("",!0)])}}}),ka=f({__name:"VPNavBarSocialLinks",setup(e){const{theme:t}=L();return(n,o)=>l(t).socialLinks?(s(),g(_e,{key:0,class:"VPNavBarSocialLinks",links:l(t).socialLinks},null,8,["links"])):m("",!0)}}),_a=_(ka,[["__scopeId","data-v-c9d8b25b"]]),ya=["href","rel","target"],$a=["innerHTML"],xa={key:2},La=f({__name:"VPNavBarTitle",setup(e){const{site:t,theme:n}=L(),{hasSidebar:o}=F(),{currentLang:a}=W(),i=$(()=>{var p;return typeof n.value.logoLink=="string"?n.value.logoLink:(p=n.value.logoLink)==null?void 0:p.link}),r=$(()=>{var p;return typeof n.value.logoLink=="string"||(p=n.value.logoLink)==null?void 0:p.rel}),v=$(()=>{var p;return typeof n.value.logoLink=="string"||(p=n.value.logoLink)==null?void 0:p.target});return(p,y)=>(s(),u("div",{class:V(["VPNavBarTitle",{"has-sidebar":l(o)}])},[d("a",{class:"title",href:i.value??l(me)(l(a).link),rel:r.value,target:v.value},[c(p.$slots,"nav-bar-title-before",{},void 0,!0),l(n).logo?(s(),g(J,{key:0,class:"logo",image:l(n).logo},null,8,["image"])):m("",!0),l(n).siteTitle?(s(),u("span",{key:1,innerHTML:l(n).siteTitle},null,8,$a)):l(n).siteTitle===void 0?(s(),u("span",xa,T(l(t).title),1)):m("",!0),c(p.$slots,"nav-bar-title-after",{},void 0,!0)],8,ya)],2))}}),Pa=_(La,[["__scopeId","data-v-19c189ee"]]),Sa={class:"items"},wa={class:"title"},Va=f({__name:"VPNavBarTranslations",setup(e){const{theme:t}=L(),{localeLinks:n,currentLang:o}=W({correspondingLink:!0});return(a,i)=>l(n).length&&l(o).label?(s(),g(ke,{key:0,class:"VPNavBarTranslations",icon:"vpi-languages",label:l(t).langMenuLabel||"Change language"},{default:h(()=>[d("div",Sa,[d("p",wa,T(l(o).label),1),(s(!0),u(E,null,M(l(n),r=>(s(),g(te,{key:r.link,item:r},null,8,["item"]))),128))])]),_:1},8,["label"])):m("",!0)}}),Ta=_(Va,[["__scopeId","data-v-b55567cc"]]),Ea={class:"wrapper"},Na={class:"container"},Ia={class:"title"},Ma={class:"content"},Ca={class:"content-body"},Aa=f({__name:"VPNavBar",props:{isScreenOpen:{type:Boolean}},emits:["toggle-screen"],setup(e){const t=e,{y:n}=we(),{hasSidebar:o}=F(),{frontmatter:a}=L(),i=S({});return he(()=>{i.value={"has-sidebar":o.value,home:a.value.layout==="home",top:n.value===0,"screen-open":t.isScreenOpen}}),(r,v)=>(s(),u("div",{class:V(["VPNavBar",i.value])},[d("div",Ea,[d("div",Na,[d("div",Ia,[b(Pa,null,{"nav-bar-title-before":h(()=>[c(r.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":h(()=>[c(r.$slots,"nav-bar-title-after",{},void 0,!0)]),_:3})]),d("div",Ma,[d("div",Ca,[c(r.$slots,"nav-bar-content-before",{},void 0,!0),b(ga,{class:"search"}),b(ua,{class:"menu"}),b(Ta,{class:"translations"}),b(ko,{class:"appearance"}),b(_a,{class:"social-links"}),b(ea,{class:"extra"}),c(r.$slots,"nav-bar-content-after",{},void 0,!0),b(oa,{class:"hamburger",active:e.isScreenOpen,onClick:v[0]||(v[0]=p=>r.$emit("toggle-screen"))},null,8,["active"])])])])]),v[1]||(v[1]=d("div",{class:"divider"},[d("div",{class:"divider-line"})],-1))],2))}}),Ha=_(Aa,[["__scopeId","data-v-1e0bb8f0"]]),Ba={key:0,class:"VPNavScreenAppearance"},Da={class:"text"},qa=f({__name:"VPNavScreenAppearance",setup(e){const{site:t,theme:n}=L();return(o,a)=>l(t).appearance&&l(t).appearance!=="force-dark"&&l(t).appearance!=="force-auto"?(s(),u("div",Ba,[d("p",Da,T(l(n).darkModeSwitchLabel||"Appearance"),1),b(be)])):m("",!0)}}),Fa=_(qa,[["__scopeId","data-v-c6abe1a3"]]),Oa=["innerHTML"],za=f({__name:"VPNavScreenMenuLink",props:{item:{}},setup(e){const t=Z("close-screen");return(n,o)=>(s(),g(B,{class:"VPNavScreenMenuLink",href:e.item.link,target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,onClick:l(t)},{default:h(()=>[d("span",{innerHTML:e.item.text},null,8,Oa)]),_:1},8,["href","target","rel","no-icon","onClick"]))}}),Ra=_(za,[["__scopeId","data-v-d15c4fe5"]]),ja=["innerHTML"],Ua=f({__name:"VPNavScreenMenuGroupLink",props:{item:{}},setup(e){const t=Z("close-screen");return(n,o)=>(s(),g(B,{class:"VPNavScreenMenuGroupLink",href:e.item.link,target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,onClick:l(t)},{default:h(()=>[d("span",{innerHTML:e.item.text},null,8,ja)]),_:1},8,["href","target","rel","no-icon","onClick"]))}}),Ae=_(Ua,[["__scopeId","data-v-ddc424c4"]]),Ga={class:"VPNavScreenMenuGroupSection"},Wa={key:0,class:"title"},Ka=f({__name:"VPNavScreenMenuGroupSection",props:{text:{},items:{}},setup(e){return(t,n)=>(s(),u("div",Ga,[e.text?(s(),u("p",Wa,T(e.text),1)):m("",!0),(s(!0),u(E,null,M(e.items,o=>(s(),g(Ae,{key:o.text,item:o},null,8,["item"]))),128))]))}}),Ja=_(Ka,[["__scopeId","data-v-dc1dff64"]]),Ya=["aria-controls","aria-expanded"],Qa=["innerHTML"],Xa=["id"],Za={key:0,class:"item"},es={key:1,class:"item"},ts={key:2,class:"group"},ns=f({__name:"VPNavScreenMenuGroup",props:{text:{},items:{}},setup(e){const t=e,n=S(!1),o=$(()=>`NavScreenGroup-${t.text.replace(" ","-").toLowerCase()}`);function a(){n.value=!n.value}return(i,r)=>(s(),u("div",{class:V(["VPNavScreenMenuGroup",{open:n.value}])},[d("button",{class:"button","aria-controls":o.value,"aria-expanded":n.value,onClick:a},[d("span",{class:"button-text",innerHTML:e.text},null,8,Qa),r[0]||(r[0]=d("span",{class:"vpi-plus button-icon"},null,-1))],8,Ya),d("div",{id:o.value,class:"items"},[(s(!0),u(E,null,M(e.items,v=>(s(),u(E,{key:JSON.stringify(v)},["link"in v?(s(),u("div",Za,[b(Ae,{item:v},null,8,["item"])])):"component"in v?(s(),u("div",es,[(s(),g(H(v.component),z({ref_for:!0},v.props,{"screen-menu":""}),null,16))])):(s(),u("div",ts,[b(Ja,{text:v.text,items:v.items},null,8,["text","items"])]))],64))),128))],8,Xa)],2))}}),os=_(ns,[["__scopeId","data-v-32054824"]]),as={key:0,class:"VPNavScreenMenu"},ss=f({__name:"VPNavScreenMenu",setup(e){const{theme:t}=L();return(n,o)=>l(t).nav?(s(),u("nav",as,[(s(!0),u(E,null,M(l(t).nav,a=>(s(),u(E,{key:JSON.stringify(a)},["link"in a?(s(),g(Ra,{key:0,item:a},null,8,["item"])):"component"in a?(s(),g(H(a.component),z({key:1,ref_for:!0},a.props,{"screen-menu":""}),null,16)):(s(),g(os,{key:2,text:a.text||"",items:a.items},null,8,["text","items"]))],64))),128))])):m("",!0)}}),ls=f({__name:"VPNavScreenSocialLinks",setup(e){const{theme:t}=L();return(n,o)=>l(t).socialLinks?(s(),g(_e,{key:0,class:"VPNavScreenSocialLinks",links:l(t).socialLinks},null,8,["links"])):m("",!0)}}),is={class:"list"},rs=f({__name:"VPNavScreenTranslations",setup(e){const{localeLinks:t,currentLang:n}=W({correspondingLink:!0}),o=S(!1);function a(){o.value=!o.value}return(i,r)=>l(t).length&&l(n).label?(s(),u("div",{key:0,class:V(["VPNavScreenTranslations",{open:o.value}])},[d("button",{class:"title",onClick:a},[r[0]||(r[0]=d("span",{class:"vpi-languages icon lang"},null,-1)),R(" "+T(l(n).label)+" ",1),r[1]||(r[1]=d("span",{class:"vpi-chevron-down icon chevron"},null,-1))]),d("ul",is,[(s(!0),u(E,null,M(l(t),v=>(s(),u("li",{key:v.link,class:"item"},[b(B,{class:"link",href:v.link},{default:h(()=>[R(T(v.text),1)]),_:2},1032,["href"])]))),128))])],2)):m("",!0)}}),cs=_(rs,[["__scopeId","data-v-a692b20a"]]),us={class:"container"},ds=f({__name:"VPNavScreen",props:{open:{type:Boolean}},setup(e){const t=S(null),n=Ve(ee?document.body:null);return(o,a)=>(s(),g(de,{name:"fade",onEnter:a[0]||(a[0]=i=>n.value=!0),onAfterLeave:a[1]||(a[1]=i=>n.value=!1)},{default:h(()=>[e.open?(s(),u("div",{key:0,class:"VPNavScreen",ref_key:"screen",ref:t,id:"VPNavScreen"},[d("div",us,[c(o.$slots,"nav-screen-content-before",{},void 0,!0),b(ss,{class:"menu"}),b(cs,{class:"translations"}),b(Fa,{class:"appearance"}),b(ls,{class:"social-links"}),c(o.$slots,"nav-screen-content-after",{},void 0,!0)])],512)):m("",!0)]),_:3}))}}),vs=_(ds,[["__scopeId","data-v-3b72dd16"]]),ps={key:0,class:"VPNav"},hs=f({__name:"VPNav",setup(e){const{isScreenOpen:t,closeScreen:n,toggleScreen:o}=ro(),{frontmatter:a}=L(),i=$(()=>a.value.navbar!==!1);return Te("close-screen",n),Y(()=>{ee&&document.documentElement.classList.toggle("hide-nav",!i.value)}),(r,v)=>i.value?(s(),u("header",ps,[b(Ha,{"is-screen-open":l(t),onToggleScreen:l(o)},{"nav-bar-title-before":h(()=>[c(r.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":h(()=>[c(r.$slots,"nav-bar-title-after",{},void 0,!0)]),"nav-bar-content-before":h(()=>[c(r.$slots,"nav-bar-content-before",{},void 0,!0)]),"nav-bar-content-after":h(()=>[c(r.$slots,"nav-bar-content-after",{},void 0,!0)]),_:3},8,["is-screen-open","onToggleScreen"]),b(vs,{open:l(t)},{"nav-screen-content-before":h(()=>[c(r.$slots,"nav-screen-content-before",{},void 0,!0)]),"nav-screen-content-after":h(()=>[c(r.$slots,"nav-screen-content-after",{},void 0,!0)]),_:3},8,["open"])])):m("",!0)}}),ms=_(hs,[["__scopeId","data-v-221dd171"]]),fs=["role","tabindex"],bs={key:1,class:"items"},gs=f({__name:"VPSidebarItem",props:{item:{},depth:{}},setup(e){const t=e,{collapsed:n,collapsible:o,isLink:a,isActiveLink:i,hasActiveLink:r,hasChildren:v,toggle:p}=dt($(()=>t.item)),y=$(()=>v.value?"section":"div"),P=$(()=>a.value?"a":"div"),k=$(()=>v.value?t.depth+2===7?"p":`h${t.depth+2}`:"p"),x=$(()=>a.value?void 0:"button"),w=$(()=>[[`level-${t.depth}`],{collapsible:o.value},{collapsed:n.value},{"is-link":a.value},{"is-active":i.value},{"has-active":r.value}]);function N(C){"key"in C&&C.key!=="Enter"||!t.item.link&&p()}function I(){t.item.link&&p()}return(C,A)=>{const O=U("VPSidebarItem",!0);return s(),g(H(y.value),{class:V(["VPSidebarItem",w.value])},{default:h(()=>[e.item.text?(s(),u("div",z({key:0,class:"item",role:x.value},Re(e.item.items?{click:N,keydown:N}:{},!0),{tabindex:e.item.items&&0}),[A[1]||(A[1]=d("div",{class:"indicator"},null,-1)),e.item.link?(s(),g(B,{key:0,tag:P.value,class:"link",href:e.item.link,rel:e.item.rel,target:e.item.target},{default:h(()=>[(s(),g(H(k.value),{class:"text",innerHTML:e.item.text},null,8,["innerHTML"]))]),_:1},8,["tag","href","rel","target"])):(s(),g(H(k.value),{key:1,class:"text",innerHTML:e.item.text},null,8,["innerHTML"])),e.item.collapsed!=null&&e.item.items&&e.item.items.length?(s(),u("div",{key:2,class:"caret",role:"button","aria-label":"toggle section",onClick:I,onKeydown:je(I,["enter"]),tabindex:"0"},[...A[0]||(A[0]=[d("span",{class:"vpi-chevron-right caret-icon"},null,-1)])],32)):m("",!0)],16,fs)):m("",!0),e.item.items&&e.item.items.length?(s(),u("div",bs,[e.depth<5?(s(!0),u(E,{key:0},M(e.item.items,G=>(s(),g(O,{key:G.text,item:G,depth:e.depth+1},null,8,["item","depth"]))),128)):m("",!0)])):m("",!0)]),_:1},8,["class"])}}}),ks=_(gs,[["__scopeId","data-v-c529696d"]]),_s=f({__name:"VPSidebarGroup",props:{items:{}},setup(e){const t=S(!0);let n=null;return q(()=>{n=setTimeout(()=>{n=null,t.value=!1},300)}),Ue(()=>{n!=null&&(clearTimeout(n),n=null)}),(o,a)=>(s(!0),u(E,null,M(e.items,i=>(s(),u("div",{key:i.text,class:V(["group",{"no-transition":t.value}])},[b(ks,{item:i,depth:0},null,8,["item"])],2))),128))}}),ys=_(_s,[["__scopeId","data-v-2463bc49"]]),$s={class:"nav",id:"VPSidebarNav","aria-labelledby":"sidebar-aria-label",tabindex:"-1"},xs=f({__name:"VPSidebar",props:{open:{type:Boolean}},setup(e){const{sidebarGroups:t,hasSidebar:n}=F(),o=e,a=S(null),i=Ve(ee?document.body:null);D([o,a],()=>{var v;o.open?(i.value=!0,(v=a.value)==null||v.focus()):i.value=!1},{immediate:!0,flush:"post"});const r=S(0);return D(t,()=>{r.value+=1},{deep:!0}),(v,p)=>l(n)?(s(),u("aside",{key:0,class:V(["VPSidebar",{open:e.open}]),ref_key:"navEl",ref:a,onClick:p[0]||(p[0]=Ge(()=>{},["stop"]))},[p[2]||(p[2]=d("div",{class:"curtain"},null,-1)),d("nav",$s,[p[1]||(p[1]=d("span",{class:"visually-hidden",id:"sidebar-aria-label"}," Sidebar Navigation ",-1)),c(v.$slots,"sidebar-nav-before",{},void 0,!0),(s(),g(ys,{items:l(t),key:r.value},null,8,["items"])),c(v.$slots,"sidebar-nav-after",{},void 0,!0)])],2)):m("",!0)}}),Ls=_(xs,[["__scopeId","data-v-881d65aa"]]),Ps=f({__name:"VPSkipLink",setup(e){const{theme:t}=L(),n=X(),o=S();D(()=>n.path,()=>o.value.focus());function a({target:i}){const r=document.getElementById(decodeURIComponent(i.hash).slice(1));if(r){const v=()=>{r.removeAttribute("tabindex"),r.removeEventListener("blur",v)};r.setAttribute("tabindex","-1"),r.addEventListener("blur",v),r.focus(),window.scrollTo(0,0)}}return(i,r)=>(s(),u(E,null,[d("span",{ref_key:"backToTop",ref:o,tabindex:"-1"},null,512),d("a",{href:"#VPContent",class:"VPSkipLink visually-hidden",onClick:a},T(l(t).skipToContentLabel||"Skip to content"),1)],64))}}),Ss=_(Ps,[["__scopeId","data-v-fec4c3f9"]]),ws=f({__name:"Layout",setup(e){const{isOpen:t,open:n,close:o}=F(),a=X();D(()=>a.path,o),ut(t,o);const{frontmatter:i}=L(),r=We(),v=$(()=>!!r["home-hero-image"]);return Te("hero-image-slot-exists",v),(p,y)=>{const P=U("Content");return l(i).layout!==!1?(s(),u("div",{key:0,class:V(["Layout",l(i).pageClass])},[c(p.$slots,"layout-top",{},void 0,!0),b(Ss),b(Qe,{class:"backdrop",show:l(t),onClick:l(o)},null,8,["show","onClick"]),b(ms,null,{"nav-bar-title-before":h(()=>[c(p.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":h(()=>[c(p.$slots,"nav-bar-title-after",{},void 0,!0)]),"nav-bar-content-before":h(()=>[c(p.$slots,"nav-bar-content-before",{},void 0,!0)]),"nav-bar-content-after":h(()=>[c(p.$slots,"nav-bar-content-after",{},void 0,!0)]),"nav-screen-content-before":h(()=>[c(p.$slots,"nav-screen-content-before",{},void 0,!0)]),"nav-screen-content-after":h(()=>[c(p.$slots,"nav-screen-content-after",{},void 0,!0)]),_:3}),b(io,{open:l(t),onOpenMenu:l(n)},null,8,["open","onOpenMenu"]),b(Ls,{open:l(t)},{"sidebar-nav-before":h(()=>[c(p.$slots,"sidebar-nav-before",{},void 0,!0)]),"sidebar-nav-after":h(()=>[c(p.$slots,"sidebar-nav-after",{},void 0,!0)]),_:3},8,["open"]),b(Un,null,{"page-top":h(()=>[c(p.$slots,"page-top",{},void 0,!0)]),"page-bottom":h(()=>[c(p.$slots,"page-bottom",{},void 0,!0)]),"not-found":h(()=>[c(p.$slots,"not-found",{},void 0,!0)]),"home-hero-before":h(()=>[c(p.$slots,"home-hero-before",{},void 0,!0)]),"home-hero-info-before":h(()=>[c(p.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":h(()=>[c(p.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":h(()=>[c(p.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":h(()=>[c(p.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":h(()=>[c(p.$slots,"home-hero-image",{},void 0,!0)]),"home-hero-after":h(()=>[c(p.$slots,"home-hero-after",{},void 0,!0)]),"home-features-before":h(()=>[c(p.$slots,"home-features-before",{},void 0,!0)]),"home-features-after":h(()=>[c(p.$slots,"home-features-after",{},void 0,!0)]),"doc-footer-before":h(()=>[c(p.$slots,"doc-footer-before",{},void 0,!0)]),"doc-before":h(()=>[c(p.$slots,"doc-before",{},void 0,!0)]),"doc-after":h(()=>[c(p.$slots,"doc-after",{},void 0,!0)]),"doc-top":h(()=>[c(p.$slots,"doc-top",{},void 0,!0)]),"doc-bottom":h(()=>[c(p.$slots,"doc-bottom",{},void 0,!0)]),"aside-top":h(()=>[c(p.$slots,"aside-top",{},void 0,!0)]),"aside-bottom":h(()=>[c(p.$slots,"aside-bottom",{},void 0,!0)]),"aside-outline-before":h(()=>[c(p.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":h(()=>[c(p.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":h(()=>[c(p.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":h(()=>[c(p.$slots,"aside-ads-after",{},void 0,!0)]),_:3}),b(Yn),c(p.$slots,"layout-bottom",{},void 0,!0)],2)):(s(),g(P,{key:1}))}}}),Vs=_(ws,[["__scopeId","data-v-4441b9b3"]]),Ts={Layout:Vs,enhanceApp:({app:e})=>{e.component("Badge",Ke)}},Es={accordion:{html:`
<onn-accordion style="max-width: 360px">
  <onn-accordion-item heading="기본" open>접수번호 · 신청인</onn-accordion-item>
  <onn-accordion-item heading="모양">너비 120px · 가운데 맞춤</onn-accordion-item>
  <onn-accordion-item heading="동작" disabled>눌렀을 때 상세를 연다</onn-accordion-item>
</onn-accordion>`},"accordion-item":{html:`
<onn-accordion multiple style="max-width: 360px">
  <onn-accordion-item heading="처음부터 열림" open>여러 개를 함께 열 수 있다 (multiple)</onn-accordion-item>
  <onn-accordion-item heading="닫힘">누르면 열린다</onn-accordion-item>
</onn-accordion>`},alert:{html:`
<div class="stack" style="max-width: 480px">
  <onn-alert>저장한 내용은 다음 조회부터 보입니다.</onn-alert>
  <onn-alert tone="success" heading="저장했습니다">접수번호 2026-001259 로 등록되었습니다.</onn-alert>
  <onn-alert tone="warning">마감까지 2일 남았습니다.</onn-alert>
  <onn-alert tone="danger" heading="저장하지 못했습니다">잠시 뒤에 다시 시도해 주세요.</onn-alert>
  <onn-alert tone="neutral" heading="담당자 메모">다음 주에 다시 확인합니다.</onn-alert>
</div>`},"app-shell":{html:`
<div style="height: 260px; border: 1px solid var(--onn-color-border)">
  <onn-app-shell>
    <span slot="brand">업무 시스템</span>
    <span slot="header">홍길동</span>
    <onn-button slot="header" variant="text">로그아웃</onn-button>
    <onn-tree slot="sidebar" label="업무 메뉴" leaf-only></onn-tree>
    <div style="padding: 12px">고른 메뉴: <span class="now">users</span></div>
  </onn-app-shell>
</div>`,script:`
const tree = root.querySelector('onn-tree');
tree.items = [
  { value: 'ops', label: '운영관리', children: [{ value: 'users', label: '사용자관리' }, { value: 'roles', label: '권한관리' }] },
  { value: 'stats', label: '통계', children: [{ value: 'daily', label: '일별 현황' }] },
];
tree.value = 'users';
tree.addEventListener('onn-select', (event) => {
  root.querySelector('.now').textContent = event.detail.value;
});`},badge:{html:`
<div class="row">
  <onn-badge>임시저장</onn-badge>
  <onn-badge tone="warning">승인대기</onn-badge>
  <onn-badge tone="success">정상</onn-badge>
  <onn-badge tone="danger">계정잠김</onn-badge>
  <onn-badge tone="info">검토중</onn-badge>
  <onn-badge tone="primary">신규</onn-badge>
</div>
<div class="row">
  <onn-badge variant="solid">탈퇴</onn-badge>
  <onn-badge tone="warning" variant="solid">승인대기</onn-badge>
  <onn-badge tone="success" variant="solid">정상</onn-badge>
  <onn-badge tone="danger" variant="solid">계정잠김</onn-badge>
</div>`},breadcrumb:{html:`
<onn-breadcrumb>
  <a href="#home">홈</a>
  <a href="#work">업무</a>
  <a href="#ops">운영관리</a>
  <span>사용자관리</span>
</onn-breadcrumb>`},button:{html:`
<div class="row">
  <onn-button>조회</onn-button>
  <onn-button variant="solid-gray">닫기</onn-button>
  <onn-button variant="line-basic">초기화</onn-button>
  <onn-button variant="line-primary">엑셀</onn-button>
  <onn-button variant="text">자세히</onn-button>
  <onn-button variant="solid-danger">삭제</onn-button>
  <onn-button variant="solid-success">승인</onn-button>
  <onn-button variant="solid-warning">반려</onn-button>
</div>
<div class="row">
  <onn-button size="xs">xs</onn-button>
  <onn-button size="sm">sm (기본)</onn-button>
  <onn-button size="md">md</onn-button>
  <onn-button shape="pill">둥근 모양</onn-button>
  <onn-button disabled>쓸 수 없음</onn-button>
  <onn-button loading>저장 중</onn-button>
</div>`},checkbox:{html:`
<div class="row">
  <onn-checkbox name="open" value="Y">미처리만</onn-checkbox>
  <onn-checkbox checked>고른 것</onn-checkbox>
  <onn-checkbox indeterminate>일부만 고른 것</onn-checkbox>
  <onn-checkbox disabled>쓸 수 없음</onn-checkbox>
  <onn-checkbox invalid>오류</onn-checkbox>
</div>`},"checkbox-group":{html:`
<div class="stack">
  <onn-checkbox-group class="state" label="처리 상태" name="state" value="R,D">
    <option value="R">접수</option>
    <option value="P">처리중</option>
    <option value="D">완료</option>
    <option value="X" disabled>반려</option>
  </onn-checkbox-group>
  <onn-checkbox-group label="알림" orientation="vertical" value="M">
    <option value="S">문자</option>
    <option value="M">메일</option>
  </onn-checkbox-group>
  <div>고른 값: <span class="now">R, D</span></div>
</div>`,script:`
root.querySelector('.state').addEventListener('onn-change', (event) => {
  root.querySelector('.now').textContent = event.detail.value.join(', ') || '(없음)';
});`},"color-picker":{html:`
<div class="stack">
  <onn-color-picker label="글자색" value="#2a66d9"></onn-color-picker>
  <onn-color-picker label="바탕색" value="#ffffff" swatches="#ff0000;#00ff00;#0000ff;#ffffff;#000000"></onn-color-picker>
  <onn-color-picker label="선 색" value="#0b7059" hide-text></onn-color-picker>
</div>`},combobox:{html:`
<div class="stack">
  <onn-combobox class="dept" label="부서" placeholder="부서 찾기" value="dev1">
    <option value="plan">기획팀</option>
    <option value="dev1">개발1팀</option>
    <option value="dev2">개발2팀</option>
    <option value="design">디자인팀</option>
    <option value="sales" disabled>영업팀</option>
    <option value="hr">인사팀</option>
  </onn-combobox>
  <onn-combobox label="글꼴 (비울 수 없다)" value="noto" no-clear>
    <option value="noto">Noto Sans KR</option>
    <option value="pretendard">Pretendard</option>
  </onn-combobox>
  <div>고른 값: <span class="now">dev1</span></div>
</div>`,script:`
root.querySelector('.dept').addEventListener('onn-change', (event) => {
  root.querySelector('.now').textContent = event.detail.value || '(없음)';
});`},"data-table":{html:`
<onn-data-table label="접수 목록" row-key="no" selectable multiple local-sort style="height: 190px">
  <table>
    <thead>
      <tr>
        <th key="no" align="center" width="110" sortable>접수번호</th>
        <th key="name" width="90" sortable>신청인</th>
        <th key="title">제목</th>
        <th key="amount" align="right" width="110" sortable>신청 금액</th>
        <th key="status" align="center" width="80">상태</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>2026-001258</td><td>홍길동</td><td>사무용품 구매 신청</td><td>128,000</td><td>접수</td></tr>
      <tr><td>2026-001257</td><td>이영희</td><td>출장비 정산 (부산)</td><td>342,500</td><td>검토 중</td></tr>
      <tr><td>2026-001256</td><td>김철수</td><td>교육 수강 신청</td><td>90,000</td><td>완료</td></tr>
      <tr><td>2026-001255</td><td>박서연</td><td>노트북 교체 요청</td><td>1,850,000</td><td>검토 중</td></tr>
      <tr><td>2026-001254</td><td>정우성</td><td>회의실 장비 수리</td><td>65,000</td><td>접수</td></tr>
      <tr><td>2026-001253</td><td>최지우</td><td>명함 인쇄</td><td>22,000</td><td>완료</td></tr>
    </tbody>
  </table>
</onn-data-table>
<p class="note">고른 행: <span class="picked">없음</span></p>`,script:`
root.querySelector('onn-data-table').addEventListener('onn-select', (event) => {
  root.querySelector('.picked').textContent = event.detail.values.join(', ') || '없음';
});`},"date-picker":{html:`
<div class="row">
  <onn-date-picker label="접수일" value="2026-12-25"></onn-date-picker>
  <onn-date-picker label="기간 안에서만" min="2026-12-01" max="2026-12-31"></onn-date-picker>
  <onn-date-picker label="쓸 수 없음" value="2026-12-25" disabled></onn-date-picker>
</div>`},"date-range":{html:`
<div class="stack">
  <onn-date-range label="조회 기간" start="2026-12-01" end="2026-12-25"></onn-date-range>
  <onn-date-range label="이번 달 안에서만" min="2026-12-01" max="2026-12-31"></onn-date-range>
  <onn-date-range label="쓸 수 없음" start="2026-12-01" end="2026-12-25" disabled></onn-date-range>
</div>`},dialog:{html:`
<div class="row">
  <onn-button class="open" data-target="centre">창 열기</onn-button>
  <onn-button class="open" data-target="side" variant="line-basic">옆 패널 열기</onn-button>
</div>
<onn-dialog id="centre" heading="접수 내용" size="sm">
  <p style="margin: 0">저장한 뒤에는 접수번호를 바꿀 수 없습니다.</p>
  <onn-button slot="footer" variant="line-basic" class="close">닫기</onn-button>
  <onn-button slot="footer" class="close">확인</onn-button>
</onn-dialog>
<onn-dialog id="side" heading="접수 상세" placement="right">
  <p style="margin: 0">목록을 떠나지 않고 한 건의 내용을 봅니다.</p>
  <onn-button slot="footer" class="close">닫기</onn-button>
</onn-dialog>`,script:`
for (const button of root.querySelectorAll('.open'))
  button.addEventListener('click', () => (root.querySelector('#' + button.dataset.target).open = true));
for (const button of root.querySelectorAll('.close'))
  button.addEventListener('click', () => (button.closest('onn-dialog').open = false));`},divider:{html:`
<div class="stack">
  <span>접수 정보</span>
  <onn-divider></onn-divider>
  <onn-divider>추가 정보</onn-divider>
  <onn-divider align="start">접속 이력</onn-divider>
  <div class="row">
    <onn-button variant="text">조회</onn-button>
    <onn-divider orientation="vertical"></onn-divider>
    <onn-button variant="text">저장</onn-button>
    <onn-button variant="text">삭제</onn-button>
  </div>
</div>`},dock:{html:`
<onn-dock style="height: 200px; border: 1px solid var(--onn-color-border)">
  <div dock="top" style="padding: 6px; background: var(--onn-color-surface-header)">top</div>
  <div dock="bottom" style="padding: 6px; background: var(--onn-color-surface-header)">bottom</div>
  <div dock="left" dock-size="120" style="padding: 6px; border-right: 1px solid var(--onn-color-border)">left (120px)</div>
  <div dock="fill" style="padding: 6px">fill — 남은 자리를 채운다</div>
</onn-dock>`},"dropdown-menu":{html:`
<onn-dropdown-menu label="행 작업">
  <onn-button slot="trigger" variant="line-basic">작업</onn-button>
  <option value="edit">수정</option>
  <option value="copy">복사</option>
  <option value="delete" disabled>삭제</option>
</onn-dropdown-menu>`},field:{html:`
<div class="stack">
  <onn-field label="신청인" required>
    <onn-input></onn-input>
  </onn-field>
  <onn-field label="신청 금액" help="원 단위로 넣는다.">
    <onn-number-input></onn-number-input>
  </onn-field>
  <onn-field label="제목" required error="제목을 넣어 주세요.">
    <onn-input></onn-input>
  </onn-field>
  <onn-field label="상태" layout="left">
    <onn-select>
      <option value="RECEIVED">접수</option>
      <option value="REVIEW">검토 중</option>
    </onn-select>
  </onn-field>
</div>`},"file-upload":{html:`
<div class="stack">
  <onn-file-upload class="docs" label="첨부" multiple accept=".pdf,image/*" max-size="5" max-files="3"></onn-file-upload>
  <p class="note">PDF · 이미지, 파일마다 5MB 까지, 3개까지. 알림: <span class="now">(없음)</span></p>
</div>`,script:`
const why = { type: '종류가 맞지 않음', size: '5MB 초과', count: '3개 초과' };
const now = root.querySelector('.now');
root.querySelector('.docs').addEventListener('onn-change', (event) => {
  now.textContent = '파일 ' + event.detail.files.length + '개';
});
root.querySelector('.docs').addEventListener('onn-reject', (event) => {
  now.textContent = event.detail.rejected.map((item) => item.file.name + ' — ' + why[item.reason]).join(', ');
});`},"form-actions":{html:`
<div class="stack" style="max-width: 520px">
  <onn-form-actions>
    <span slot="info">저장하지 않은 변경이 있습니다</span>
    <onn-button variant="line-basic">되돌리기</onn-button>
    <onn-button>저장</onn-button>
  </onn-form-actions>
  <onn-form-actions align="center">
    <onn-button variant="solid-gray">닫기</onn-button>
  </onn-form-actions>
</div>`},input:{html:`
<div class="row">
  <onn-input label="접수번호" placeholder="2026-000000"></onn-input>
  <onn-input label="비밀번호" type="password" value="1234"></onn-input>
  <onn-input label="크게" size="md" value="md"></onn-input>
  <onn-input label="읽기 전용" value="홍길동" readonly></onn-input>
  <onn-input label="쓸 수 없음" value="홍길동" disabled></onn-input>
  <onn-input label="오류" value="홍길동" invalid></onn-input>
  <onn-input label="시각 (휴대폰에서 숫자판)" inputmode="numeric" placeholder="09:00"></onn-input>
</div>`},link:{html:`
<p style="margin: 0">
  자세한 내용은 <onn-link href="#예">접수 안내</onn-link> 를 본다.
  바깥 사이트는 <onn-link href="https://lit.dev" target="_blank">새 창</onn-link> 으로 연다.
</p>`},"message-dialog":{html:`
<div class="row">
  <onn-button class="alert">알림</onn-button>
  <onn-button class="confirm" variant="line-basic">되묻기</onn-button>
  <span class="note answer"></span>
</div>
<onn-message-dialog class="a">저장했습니다.</onn-message-dialog>
<onn-message-dialog class="c" kind="confirm" heading="삭제">고른 2건을 삭제할까요?</onn-message-dialog>`,script:`
const alert = root.querySelector('.a');
const confirm = root.querySelector('.c');
root.querySelector('.alert').addEventListener('click', () => (alert.open = true));
root.querySelector('.confirm').addEventListener('click', () => (confirm.open = true));
confirm.addEventListener('onn-close', (event) => {
  root.querySelector('.answer').textContent = event.detail.confirmed ? '확인을 눌렀다' : '취소했다';
});`},"multi-select":{html:`
<div class="stack">
  <onn-multi-select class="city" label="지역" placeholder="지역 선택" value="seoul,daegu">
    <option value="seoul">서울</option>
    <option value="busan">부산</option>
    <option value="daegu">대구</option>
    <option value="gwangju" disabled>광주</option>
  </onn-multi-select>
  <onn-multi-select label="지역 찾기" placeholder="찾아서 고르기" searchable>
    <option value="seoul">서울</option>
    <option value="busan">부산</option>
    <option value="daegu">대구</option>
  </onn-multi-select>
  <div>고른 값: <span class="now">seoul, daegu</span></div>
</div>`,script:`
root.querySelector('.city').addEventListener('onn-change', (event) => {
  root.querySelector('.now').textContent = event.detail.value.join(', ') || '(없음)';
});`},"number-input":{html:`
<div class="row">
  <onn-number-input label="신청 금액" value="1280000"></onn-number-input>
  <onn-number-input label="소수 둘째 자리" decimals="2" value="3.14"></onn-number-input>
  <onn-number-input label="음수도 받는다" negative value="-500"></onn-number-input>
  <onn-number-input label="쓸 수 없음" value="1000" disabled></onn-number-input>
</div>
<div class="row">
  <onn-number-input label="수량 (0~10, ↑↓ 키와 단추)" value="1" min="0" max="10" stepper></onn-number-input>
  <onn-number-input label="0.5 씩" value="2.5" step="0.5" decimals="1" stepper></onn-number-input>
</div>`},"otp-input":{html:`
<div class="stack">
  <onn-otp-input label="인증번호" name="otp"></onn-otp-input>
  <onn-otp-input label="인증번호(가림)" value="123" mask></onn-otp-input>
  <onn-otp-input label="초대 코드" type="text" length="4" size="md"></onn-otp-input>
</div>`},"page-header":{html:`
<onn-page-header heading="사용자 관리">
  <onn-breadcrumb>
    <a href="#home">홈</a>
    <a href="#ops">운영관리</a>
    <span>사용자관리</span>
  </onn-breadcrumb>
</onn-page-header>`},pagination:{html:`
<onn-pagination page="3" total="258" page-size="20"></onn-pagination>
<p class="note">지금 <span class="now">3</span> 쪽</p>`,script:`
const pages = root.querySelector('onn-pagination');
pages.addEventListener('onn-change', (event) => {
  // 받은 쪽을 다시 넣어야 번호가 바뀐다 (조회가 끝난 뒤에 넣는 자리다)
  pages.page = event.detail.page;
  root.querySelector('.now').textContent = event.detail.page;
});`},panel:{html:`
<div class="stack" style="max-width: 480px">
  <onn-panel heading="신청 내용">
    <onn-button slot="actions" variant="text" size="xs">수정</onn-button>
    사무용품 구매 신청 — 128,000원
  </onn-panel>
  <onn-panel heading="처리 이력 (제목을 눌러 접는다)" collapsible>
    2026-12-24 접수 · 2026-12-25 검토 시작
  </onn-panel>
</div>`},popover:{html:`
<onn-popover label="열 설정">
  <onn-button slot="trigger" variant="line-basic">열 설정</onn-button>
  <div class="stack">
    <onn-checkbox checked>접수번호</onn-checkbox>
    <onn-checkbox checked>성명</onn-checkbox>
    <onn-checkbox>비고</onn-checkbox>
  </div>
</onn-popover>`},progress:{html:`
<div class="stack">
  <onn-progress class="upload" label="파일 올리기" value="42" show-value></onn-progress>
  <onn-progress label="처리 건수" value="30" max="60" tone="success" show-value></onn-progress>
  <onn-progress label="불러오는 중" indeterminate></onn-progress>
  <div class="row"><onn-button class="more">10% 더</onn-button></div>
</div>`,script:`
const upload = root.querySelector('.upload');
root.querySelector('.more').addEventListener('click', () => {
  upload.value = upload.value >= 100 ? 0 : upload.value + 10;
});`},"qr-code":{html:`
<div class="row">
  <onn-qr-code value="https://example.com/items/A-1024" label="품목 A-1024 의 QR 코드"></onn-qr-code>
  <onn-qr-code value="설비 3호기 점검표" size="160" error-correction="Q" label="설비 3호기 점검표"></onn-qr-code>
</div>`},"radio-group":{html:`
<div class="stack">
  <onn-radio-group label="상태" name="status" value="RECEIVED">
    <option value="RECEIVED">접수</option>
    <option value="REVIEW">검토 중</option>
    <option value="DONE">완료</option>
  </onn-radio-group>
  <onn-radio-group label="세로로" orientation="vertical" value="b">
    <option value="a">우편</option>
    <option value="b">방문</option>
    <option value="c" disabled>택배 (쓸 수 없음)</option>
  </onn-radio-group>
  <onn-radio-group label="집계 단위" variant="segmented" value="M">
    <option value="D">일별</option>
    <option value="M">월별</option>
    <option value="Y">연별</option>
  </onn-radio-group>
</div>`},rating:{html:`
<div style="display: flex; gap: 16px; align-items: center">
  <onn-rating label="만족도" value="3"></onn-rating>
  <onn-rating label="받은 점수" value="4" readonly></onn-rating>
  <onn-rating label="중요도" max="3"></onn-rating>
</div>`},"search-panel":{html:`
<form class="search">
  <onn-search-panel style="--onn-field-label-width: 56px">
    <onn-field label="접수번호" layout="left">
      <onn-input name="no" placeholder="2026-000000"></onn-input>
    </onn-field>
    <onn-field label="상태" layout="left">
      <onn-select name="status">
        <option value="">전체</option>
        <option value="RECEIVED">접수</option>
        <option value="REVIEW">검토 중</option>
      </onn-select>
    </onn-field>
    <onn-field label="접수일" layout="left">
      <onn-date-picker name="date"></onn-date-picker>
    </onn-field>
    <onn-button slot="actions" variant="line-basic" size="md">엑셀</onn-button>
  </onn-search-panel>
</form>
<p class="note">조회한 조건: <span class="sent">아직 없음</span></p>`,script:`
// 조회 버튼 · 입력칸의 Enter 는 폼 제출이다. 여기서는 보내지 않고 조건만 보인다
root.querySelector('.search').addEventListener('submit', (event) => {
  event.preventDefault();
  root.querySelector('.sent').textContent = new URLSearchParams(new FormData(event.target)).toString() || '(조건 없음)';
});`},select:{html:`
<div class="row">
  <onn-select label="상태" value="REVIEW">
    <option value="RECEIVED">접수</option>
    <option value="REVIEW">검토 중</option>
    <option value="DONE">완료</option>
  </onn-select>
  <onn-select label="고르기 전" placeholder="고르세요">
    <option value="a">우편</option>
    <option value="b">방문</option>
  </onn-select>
  <onn-select label="쓸 수 없음" disabled>
    <option value="a">우편</option>
  </onn-select>
</div>`},skeleton:{html:`
<div class="stack">
  <div class="row" style="flex-wrap: nowrap">
    <onn-skeleton shape="circle" width="32" style="flex: none"></onn-skeleton>
    <onn-skeleton lines="2" style="flex: 1"></onn-skeleton>
  </div>
  <onn-skeleton shape="rect" height="64"></onn-skeleton>
  <onn-skeleton lines="3"></onn-skeleton>
</div>`},slider:{html:`
<div style="display: flex; gap: 8px; align-items: center">
  <onn-slider label="너비" min="0" max="400" step="10" value="160"></onn-slider>
  <span class="now">160</span>
</div>`,script:`
root.querySelector('onn-slider').addEventListener('input', (event) => {
  root.querySelector('.now').textContent = event.target.value;
});`},"split-pane":{html:`
<div style="height: 160px; border: 1px solid var(--onn-color-border)">
  <onn-split-pane size="160" min="120" min-other="240" no-collapse>
    <div slot="start" style="padding: 8px">목록</div>
    <div slot="end" style="padding: 8px">상세 — 가운데 선을 끌거나 선에 포커스를 두고 화살표를 누른다. 접히지 않고(no-collapse) 이쪽은 240px 아래로 줄지 않는다(min-other)</div>
  </onn-split-pane>
</div>
<div style="height: 160px; margin-top: 12px">
  <onn-split-pane gutter fixed="end" size="200">
    <onn-panel slot="start" heading="목록">gutter — 테두리가 있는 구역 둘은 선 대신 8px 로 띄운다</onn-panel>
    <onn-panel slot="end" heading="상세">사이의 빈 자리를 끈다</onn-panel>
  </onn-split-pane>
</div>`},spinner:{html:`
<div class="row">
  <onn-spinner></onn-spinner>
  <onn-spinner size="md"></onn-spinner>
  <onn-spinner label="불러오는 중" show-label></onn-spinner>
</div>`},stepper:{html:`
<onn-stepper label="신청 단계" value="contact" clickable style="max-width: 480px">
  <option value="name">이름</option>
  <option value="contact">연락처</option>
  <option value="check">확인</option>
</onn-stepper>`},switch:{html:`
<div class="row">
  <onn-switch>알림 받기</onn-switch>
  <onn-switch checked>켜 둔 것</onn-switch>
  <onn-switch disabled>쓸 수 없음</onn-switch>
</div>`},"tab-panel":{html:`
<onn-tabs label="접수 상세" value="b">
  <onn-tab-panel value="a" label="기본 정보">기본 정보의 내용</onn-tab-panel>
  <onn-tab-panel value="b" label="첨부 (3)">첨부의 내용 — 처음에 고른 탭</onn-tab-panel>
  <onn-tab-panel value="c" label="쓸 수 없음" disabled>보이지 않는 내용</onn-tab-panel>
</onn-tabs>`},tabs:{html:`
<onn-tabs label="접수 상세" value="info">
  <onn-tab-panel value="info" label="기본 정보">신청인 홍길동 · 접수일 2026-12-24</onn-tab-panel>
  <onn-tab-panel value="files" label="첨부">견적서.pdf</onn-tab-panel>
  <onn-tab-panel value="log" label="처리 이력">2026-12-24 접수</onn-tab-panel>
</onn-tabs>
<p class="note">고른 탭: <span class="now">info</span></p>`,script:`
root.querySelector('onn-tabs').addEventListener('onn-change', (event) => {
  root.querySelector('.now').textContent = event.detail.value;
});`},textarea:{html:`
<div class="stack">
  <onn-textarea label="메모" placeholder="처리할 때 참고할 내용"></onn-textarea>
  <onn-textarea label="크기를 바꿀 수 없다" rows="2" resize="none" value="두 줄 높이"></onn-textarea>
</div>`},"theme-switcher":{html:`
<onn-theme-switcher></onn-theme-switcher>`},toast:{html:`
<div class="row">
  <onn-button class="info">알림</onn-button>
  <onn-button class="success" variant="line-basic">저장했습니다</onn-button>
  <onn-button class="danger" variant="line-basic">실패</onn-button>
</div>
<onn-toast></onn-toast>`,script:`
const toast = root.querySelector('onn-toast');
root.querySelector('.info').addEventListener('click', () => toast.show('조회 조건을 저장했습니다.'));
root.querySelector('.success').addEventListener('click', () => toast.show('저장했습니다.', { tone: 'success' }));
root.querySelector('.danger').addEventListener('click', () => toast.show('저장하지 못했습니다.', { tone: 'danger', duration: 0 }));`},toolbar:{html:`
<onn-toolbar label="목록 도구">
  <span>총 128건</span>
  <onn-button variant="line-basic">필터</onn-button>
  <onn-button slot="end">추가</onn-button>
  <onn-button slot="end" variant="line-basic">삭제</onn-button>
  <onn-button slot="end" variant="line-primary">엑셀</onn-button>
</onn-toolbar>`},tooltip:{html:`
<div class="row">
  <onn-tooltip content="바뀐 내용을 저장합니다 (Ctrl+S)">
    <onn-button>저장</onn-button>
  </onn-tooltip>
  <onn-tooltip content="아래쪽에 뜨는 설명" placement="bottom">
    <onn-button variant="line-basic">아래</onn-button>
  </onn-tooltip>
  <onn-tooltip content="오른쪽에 뜨는 설명" placement="right">
    <onn-button variant="line-basic">오른쪽</onn-button>
  </onn-tooltip>
</div>`},tree:{html:`
<div style="width: 240px">
  <onn-tree label="부서"></onn-tree>
</div>
<p class="note">고른 항목: <span class="now">없음</span></p>`,script:`
const tree = root.querySelector('onn-tree');
tree.items = [
  {
    value: 'hq',
    label: '본부',
    children: [
      { value: 'plan', label: '기획팀' },
      { value: 'dev', label: '개발팀', children: [{ value: 'web', label: '웹 파트' }, { value: 'app', label: '앱 파트' }] },
      { value: 'closed', label: '폐지된 팀', disabled: true },
    ],
  },
  { value: 'branch', label: '지사' },
];
tree.expanded = ['hq'];
tree.addEventListener('onn-select', (event) => {
  root.querySelector('.now').textContent = event.detail.item.label;
});`},"guide-theme":{html:`
<div class="row">
  <onn-button class="theme" data-theme="blue" variant="line-basic">blue</onn-button>
  <onn-button class="theme" data-theme="green" variant="line-basic">green</onn-button>
  <onn-button class="theme" data-theme="purple" variant="line-basic">purple</onn-button>
</div>
<div class="row">
  <onn-button>조회</onn-button>
  <onn-button variant="line-primary">엑셀</onn-button>
  <onn-checkbox checked>미처리만</onn-checkbox>
  <onn-switch checked>알림 받기</onn-switch>
  <onn-input value="입력칸" style="width: 120px"></onn-input>
  <onn-link href="#전환">링크</onn-link>
</div>`,script:`
for (const button of root.querySelectorAll('.theme')) {
  button.addEventListener('click', () => (document.documentElement.dataset.theme = button.dataset.theme));
}`}},Ns=f({__name:"Demo",props:{name:{}},setup(e){const t=e,n=S();return q(()=>{const o=Es[t.name];!n.value||!o||(n.value.innerHTML=o.html,o.script&&new Function("root",o.script)(n.value))}),(o,a)=>(s(),u("div",{ref_key:"box",ref:n,class:"onn-demo vp-raw"},null,512))}}),Ms={extends:Ts,enhanceApp({app:e}){e.component("Demo",Ns),ie(()=>import("./dist.TSagKuld.js"),__vite__mapDeps([2,3])),ie(()=>import("./dist.DANZAkHW.js"),__vite__mapDeps([4,3]))},setup(){const{isDark:e}=$e();q(()=>{D(e,t=>document.documentElement.dataset.mode=t?"dark":"light",{immediate:!0})})}};export{Ms as R,da as c,L as u};
