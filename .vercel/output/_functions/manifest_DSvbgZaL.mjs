import 'kleur/colors';
import { d as decodeKey } from './chunks/astro/server_BCqua5nF.mjs';
import 'clsx';
import 'cookie';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_P6Cz3V3z.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///home/nerea/Documentos/curved-cycle/","cacheDir":"file:///home/nerea/Documentos/curved-cycle/node_modules/.astro/","outDir":"file:///home/nerea/Documentos/curved-cycle/dist/","srcDir":"file:///home/nerea/Documentos/curved-cycle/src/","publicDir":"file:///home/nerea/Documentos/curved-cycle/public/","buildClientDir":"file:///home/nerea/Documentos/curved-cycle/dist/client/","buildServerDir":"file:///home/nerea/Documentos/curved-cycle/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/index.BiaBeJBb.css"}],"routeData":{"route":"/[lang]","isIndex":true,"type":"page","pattern":"^\\/([^/]+?)\\/?$","segments":[[{"content":"lang","dynamic":true,"spread":false}]],"params":["lang"],"component":"src/pages/[lang]/index.astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["/home/nerea/Documentos/curved-cycle/src/pages/[lang]/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-page:src/pages/[lang]/index@_@astro":"pages/_lang_.astro.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","/home/nerea/Documentos/curved-cycle/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_BsW3W73W.mjs","\u0000@astrojs-manifest":"manifest_DSvbgZaL.mjs","/home/nerea/Documentos/curved-cycle/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts":"_astro/Layout.astro_astro_type_script_index_0_lang.3Tvrve_S.js","/home/nerea/Documentos/curved-cycle/src/layouts/Layout.astro?astro&type=script&index=1&lang.ts":"_astro/Layout.astro_astro_type_script_index_1_lang.Caj7KIwH.js","/home/nerea/Documentos/curved-cycle/src/components/Header.astro?astro&type=script&index=0&lang.ts":"_astro/Header.astro_astro_type_script_index_0_lang.DiJfAoyb.js","/home/nerea/Documentos/curved-cycle/src/components/Footer.astro?astro&type=script&index=0&lang.ts":"_astro/Footer.astro_astro_type_script_index_0_lang.D5F1GZAx.js","/home/nerea/Documentos/curved-cycle/src/components/Map.astro?astro&type=script&index=0&lang.ts":"_astro/Map.astro_astro_type_script_index_0_lang.TocznO5Z.js","/home/nerea/Documentos/curved-cycle/src/components/LanguagePicker.astro?astro&type=script&index=0&lang.ts":"_astro/LanguagePicker.astro_astro_type_script_index_0_lang.D9wSZxNW.js","/home/nerea/Documentos/curved-cycle/node_modules/astro/components/ClientRouter.astro?astro&type=script&index=0&lang.ts":"_astro/ClientRouter.astro_astro_type_script_index_0_lang.BScVxmeO.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/home/nerea/Documentos/curved-cycle/src/components/Header.astro?astro&type=script&index=0&lang.ts","let t=document.querySelector(\"#hamburger\"),e=document.querySelector(\"#mobileHeader\"),r=document.querySelector(\"#hideHeader\");t?.addEventListener(\"click\",()=>{e?.setAttribute(\"style\",\"display: block\")});r?.addEventListener(\"click\",()=>{e?.setAttribute(\"style\",\"display: none\")});"],["/home/nerea/Documentos/curved-cycle/src/components/Footer.astro?astro&type=script&index=0&lang.ts","document.addEventListener(\"DOMContentLoaded\",()=>{document.querySelectorAll(\".year\").forEach(e=>{e.textContent=new Date().getFullYear()})});"],["/home/nerea/Documentos/curved-cycle/src/components/Map.astro?astro&type=script&index=0&lang.ts","const r=document.querySelectorAll(\"path\");r.forEach(e=>{e.addEventListener(\"mouseenter\",o(!0)),e.addEventListener(\"mouseleave\",o(!1))});function o(e){return function(a){const t=a.target.dataset.key;if(!t)return;const n=`${t}-modal`;document.querySelectorAll(`[data-key=\"${n}\"]`).forEach(l=>{l.style.display=e?\"block\":\"none\"})}}"],["/home/nerea/Documentos/curved-cycle/src/components/LanguagePicker.astro?astro&type=script&index=0&lang.ts","document.addEventListener(\"DOMContentLoaded\",()=>{document.getElementById(\"language-selector\")?.addEventListener(\"change\",e=>{window.location.href=e.target.value})});"]],"assets":["/_astro/concierto-del-grupo-de-musica.BMohdKll.jpg","/_astro/imagen-del-pueblo-de-itsasondo.aM3RWr8Q.jpg","/_astro/logotype.CcYyZhZV.svg","/_astro/foto-de-una-hamburgesa.fMPRF-B3.jpg","/_astro/mercado-al-aire-libre.BCfvWZAO.jpg","/_astro/grupo-de-chicas-pasandoselo-bien-en-un-concierto.CKaTBRMI.jpg","/_astro/gente-viendo-un-concierto-de-musica-en-la-naturaleza.WkStvc6r.jpg","/_astro/index.BiaBeJBb.css","/favicon.svg","/_astro/ClientRouter.astro_astro_type_script_index_0_lang.BScVxmeO.js","/_astro/Layout.astro_astro_type_script_index_0_lang.3Tvrve_S.js","/_astro/Layout.astro_astro_type_script_index_1_lang.Caj7KIwH.js"],"buildFormat":"directory","checkOrigin":true,"serverIslandNameMap":[],"key":"kto8vf81IEc1Doj5lJfhnHJUWModv0MJLkuae8K1Py8="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
