const url = (typeof $request !== 'undefined' && $request.url) || '';

if (/^https?:\/\/nhentai\.net\/api\/v2\/zones(?:\/(?:pu|h|i))?\/?(?:[?#]|$)/i.test(url)) {
  $done({ body: '{}' });
} else {
  const js = `<script>(function(){'use strict';
var bad=/(^|\\.)(?:tsyndicate\\.com|xlivrdr\\.com|doppiocdn\\.com|strpst\\.com|stripchat\\.com|uuidksinc\\.net)$/i;
var ok=/(^|\\.)nhentai\\.net$/i;
var ad='.ad-wrapper,.advertisement,.advt,[id^="ts_ad_"]';
var link='a[href],area[href]';
var res='iframe[src],script[src],img[src],source[src]';
function s(v){return v==null?'':String(v).trim()}
function u(v){v=s(v);if(!v)return null;try{return new URL(v,location.href)}catch(e){return null}}
function blank(v){v=s(v);return v===''||/^(?:about:blank|javascript:|data:|blob:)/i.test(v)}
function blocked(v){v=s(v);if(!v)return false;if(/^(?:about:blank|javascript:|data:|blob:)/i.test(v))return true;var x=u(v);return !x||bad.test(x.hostname)}
function allowed(v){if(blank(v))return false;var x=u(v);return !!x&&ok.test(x.hostname)}
function a(n){while(n&&n!==document){if(n.tagName==='A'||n.tagName==='AREA')return n;n=n.parentNode}return null}
function stop(e){e.preventDefault();e.stopImmediatePropagation()}
var open=window.open;
var open2=function(v){if(!allowed(v))return null;return open.apply(window,arguments)};
try{Object.defineProperty(window,'open',{get:function(){return open2},set:function(){},configurable:false})}catch(e){window.open=open2}
try{Window.prototype.open=open2}catch(e){}
try{var aclick=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){var h=this.getAttribute('href')||this.href||'';if(!allowed(h))return;return aclick.apply(this,arguments)}}catch(e){}
function guard(e){var x=a(e.target);if(!x)return;var h=x.getAttribute('href')||x.href||'';if(blocked(h))stop(e)}
['pointerdown','mousedown','mouseup','touchstart','auxclick','click'].forEach(function(t){window.addEventListener(t,guard,true)});
function prop(p,k){try{var d=Object.getOwnPropertyDescriptor(p,k);if(!d||!d.set||!d.get)return;Object.defineProperty(p,k,{get:d.get,set:function(v){if(blocked(v))return;return d.set.call(this,v)},configurable:true})}catch(e){}}
try{var set=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){if(/^(?:src|href|data-src)$/i.test(String(k))&&blocked(v))return;return set.apply(this,arguments)}}catch(e){}
prop(HTMLScriptElement.prototype,'src');prop(HTMLIFrameElement.prototype,'src');prop(HTMLImageElement.prototype,'src');prop(HTMLSourceElement.prototype,'src');prop(HTMLAnchorElement.prototype,'href');
try{var st=document.createElement('style');st.textContent=ad+'{display:none!important;visibility:hidden!important}';(document.head||document.documentElement).appendChild(st)}catch(e){}
function rm(x){try{if(x&&x.parentNode)x.parentNode.removeChild(x)}catch(e){}}
function off(x){try{x.removeAttribute('href');x.removeAttribute('target');x.setAttribute('rel','noopener noreferrer');x.style.pointerEvents='none';x.style.cursor='default'}catch(e){}}
function one(x){if(!x||x.nodeType!==1)return;try{if(x.matches&&x.matches(ad)){rm(x);return}if(x.matches&&x.matches(link)){var h=x.getAttribute('href')||x.href;if(blocked(h))off(x)}if(x.matches&&x.matches(res)){var r=x.getAttribute('src')||x.src;if(blocked(r)){rm(x);return}}}catch(e){}}
function clean(root){if(!root||root.nodeType!==1)return;one(root);if(!root.querySelectorAll)return;try{var all=root.querySelectorAll(ad+','+link+','+res);for(var i=0;i<all.length;i++)one(all[i])}catch(e){}}
var q=[],timer=false;
function flush(){timer=false;var list=q;q=[];for(var i=0;i<list.length;i++)clean(list[i])}
function push(n){if(!n||n.nodeType!==1)return;if(q.length<80)q.push(n);else q=[document.documentElement];if(!timer){timer=true;setTimeout(flush,50)}}
clean(document.documentElement);
document.addEventListener('DOMContentLoaded',function(){clean(document.documentElement)},{once:true});
if(window.MutationObserver){new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='attributes')push(m.target);else for(var j=0;j<m.addedNodes.length;j++)push(m.addedNodes[j])}}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href','src','data-src','target','id','class']})}
})();</script>`;

  function patch(html) {
    return html
      .replace(/<meta\b[^>]*http-equiv=["']delegate-ch["'][^>]*tsyndicate[^>]*>\s*/ig, '')
      .replace(/<script\b(?=[^>]*\bdata-sveltekit-fetched\b)(?=[^>]*\bdata-url=["']\/api\/v2\/zones["'])[^>]*>[\s\S]*?<\/script>/ig, '<script type="application/json" data-sveltekit-fetched data-url="/api/v2/zones">{"status":200,"statusText":"OK","headers":{"content-type":"application/json"},"body":"{}"}</script>')
      .replace(/<div\b[^>]*class=["'][^"']*\bad-wrapper\b[^"']*["'][^>]*>\s*<!---->\s*<section\b[^>]*class=["'][^"']*\badvertisement\b[^"']*\badvt\b[^"']*["'][^>]*>\s*<div\b[^>]*id=["']ts_ad_[^"']*["'][^>]*>\s*<\/div>\s*<\/section>\s*<!---->\s*<\/div>/ig, '')
      .replace(/\s+href=(["'])(?:https?:)?\/\/(?:[^"']+\.)?tsyndicate\.com\/[^"']*\1/ig, ' href="#" data-blocked="ts"');
  }

  let body = $response.body;
  if (body && typeof body === 'string') {
    body = patch(body);
    if (body.indexOf('<head>') !== -1) {
      body = body.replace('<head>', '<head>' + js);
    } else if (body.search(/<head\b/i) !== -1) {
      body = body.replace(/<head([^>]*)>/i, '<head$1>' + js);
    } else if (body.search(/<html\b/i) !== -1) {
      body = body.replace(/<html([^>]*)>/i, '<html$1>' + js);
    } else {
      body = js + body;
    }
  }
  $done({ body });
}
