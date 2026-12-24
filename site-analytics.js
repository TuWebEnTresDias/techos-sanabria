/* TuWebEn3Dias · consent-gated PostHog conversions + privacy-safe replay */
(() => {
  if (window.SiteConversions) return;
  const site = 'techos-sanabria.com';
  const siteSlug = 'techos-sanabria';
  const TOKEN = 'phc_zRJZ5SvArTjrYcxxgLg35xTBeTofkA6DnmJoE6SXfPQV';
  const allowedPaths = new Set(["/blogs/antecedentes-reparaciones-techo/","/blogs/antes-de-impermeabilizar-un-techo/","/blogs/canaletas-bajadas-senales-desborde/","/blogs/humedad-en-paredes-que-observar/","/blogs/","/blogs/que-enviar-para-consultar-por-una-filtracion/","/blogs/registrar-patron-mancha-humedad/","/blogs/revision-profesional-del-techo/","/blogs/senales-de-filtracion-en-el-techo/","/blogs/viento-fuerte-techo-observar-desde-suelo/","/"]);
  const hosts = new Set([site, 'www.' + site]);
  const storageKey = 'tw3-analytics-consent-v2';
  const allowedLocations = new Set(['hero', 'header', 'floating', 'services', 'contact', 'footer', 'blog', 'other']);
  const allowedWhatsApp = new Set(['wa.me', 'api.whatsapp.com', 'web.whatsapp.com']);
  const methods = new Set(['whatsapp_handoff', 'backend_success']);
  let consent = null, initialized = false;
  const recent = new WeakMap();
  let panel, preference;
  const isLive = location.protocol === 'https:' && hosts.has(location.hostname);
  if (isLive) {
    try { const saved = localStorage.getItem(storageKey); if (saved === 'yes' || saved === 'no') consent = saved; else if (localStorage.getItem('tw3-analytics-consent-v1') === 'no') consent = 'no'; } catch (_) {}
    if (navigator.globalPrivacyControl === true) consent = 'no';
  }
  function pagePath() {
    const path = location.pathname.replace(/\/index\.html$/, '/');
    return allowedPaths.has(path) ? path : '/';
  }
  // Replay is restricted to known public paths; query strings are never part of replay.
  // Links containing visitor identifiers cannot start recording even after consent.
  function replaySafeLocation() {
    const path = location.pathname.replace(/\/index\.html$/, '/');
    return allowedPaths.has(path) && !location.search &&
      (!location.hash || /^#[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(location.hash));
  }
  function redactText(text) {
    return String(text).replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[oculto]')
      .replace(/(?:\+?\d[\d\s().-]{6,}\d)/g, '[oculto]');
  }
  function maskAttribute(name, value, node) {
    const n = name.toLowerCase();
    if (n === 'value' || n.startsWith('data-') || n.startsWith('on') || n === 'action' || n === 'formaction' || n === 'srcdoc') return '[oculto]';
    if (n === 'href' || n === 'src' || n === 'poster' || n === 'cite' || n === 'ping') {
      try {
        const u = new URL(value, location.href);
        if (u.protocol !== 'https:' && u.protocol !== 'http:') return '[oculto]';
        if (allowedWhatsApp.has(u.hostname) || u.username || u.password) return '[oculto]';
        return u.origin + u.pathname;
      } catch (_) { return '[oculto]'; }
    }
    if (n === 'srcset') return '[oculto]';
    if (['class','id','style','type','role','width','height','tabindex'].includes(n)) return value;
    return redactText(value);
  }
  function sanitizeEvent(event) {
    if (consent !== 'yes' || !event) return null;
    // The SDK transports already-masked rrweb payloads separately (`$snapshot`) via /s/.
    // Retain the opaque recording payload when handed to this hook, but never include extra analytics metadata.
    if (event.event === '$snapshot') {
      if (!replaySafeLocation()) return null;
      const p = event.properties || {};
      const safe = {};
      for (const k of ['distinct_id','$session_id','$window_id','$device_id','$insert_id','$lib','$lib_version','$snapshot_data','$snapshot_items','$snapshot_source','$snapshot_bytes','$snapshot_count','$snapshot_event_count','$snapshot_schema_version']) {
        if (Object.hasOwn(p,k)) safe[k] = p[k];
      }
      safe.$geoip_disable = true;
      return {event: event.event, properties: safe, timestamp: event.timestamp, uuid: event.uuid};
    }
    if (!['$pageview', 'whatsapp_clicked', 'form_submitted'].includes(event.event)) return null;
    const p = event.properties || {};
    const safe = { site, site_slug: siteSlug, '$current_url': location.origin + pagePath(), '$pathname': pagePath(), '$host': site, '$geoip_disable': true };
    for (const k of ['distinct_id','$session_id','$window_id','$device_id','$insert_id','$lib','$lib_version','$browser','$device_type','$os']) {
      if (typeof p[k] === 'string' || typeof p[k] === 'number') safe[k] = p[k];
    }
    if (event.event === 'whatsapp_clicked') safe.cta_location = allowedLocations.has(p.cta_location) ? p.cta_location : 'other';
    if (event.event === 'form_submitted') {
      if (!methods.has(p.method)) return null;
      safe.method = p.method; safe.form_id = 'contact';
    }
    return { event: event.event, properties: safe, timestamp: event.timestamp, uuid: event.uuid };
  }
  function init() {
    if (!isLive || consent !== 'yes') return;
    if (initialized) {
      try { window.posthog?.opt_in_capturing?.(); if (replaySafeLocation()) { window.posthog?.set_config?.({disable_session_recording:false}); window.posthog?.startSessionRecording?.(); } } catch (_) {}
      return;
    }
    if (window.posthog && window.posthog.__loaded) return; // avoid any duplicate project init
    initialized = true;
  !function (t, e) {
    var o, n, p, r;
    e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) {
      function g(t, e) {
        var o = e.split('.');
        2 == o.length && (t = t[o[0]], e = o[1]);
        t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
      }
      (p = t.createElement('script')).type = 'text/javascript';
      p.crossOrigin = 'anonymous';
      p.async = true;
      p.src = s.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
      (r = t.getElementsByTagName('script')[0]).parentNode.insertBefore(p, r);
      var u = e;
      void 0 !== a ? u = e[a] = [] : a = 'posthog';
      u.people = u.people || [];
      u.toString = function (t) { var e = 'posthog'; return 'posthog' !== a && (e += '.' + a), t || (e += ' (stub)'), e; };
      u.people.toString = function () { return u.toString(1) + '.people (stub)'; };
      n = 'init capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags getGroups getSessionId getWindowId captureException startSessionRecording stopSessionRecording sessionRecordingStarted get_property getSessionRecordingProperties'.split(' ');
      for (o = 0; o < n.length; o++) g(u, n[o]);
      e._i.push([i, s, a]);
    }, e.__SV = 1);
  }(document, window.posthog || []);
    window.posthog.init(TOKEN, {
      api_host: 'https://us.i.posthog.com',
      defaults: '2026-05-30', person_profiles: 'identified_only',
      capture_pageview: false, capture_pageleave: false,
      autocapture: false, capture_dead_clicks: false, capture_exceptions: false,
      capture_heatmaps: false, capture_performance: false,
      disable_session_recording: !replaySafeLocation(), enable_recording_console_log: false,
      session_recording: {
        maskAllInputs: true,
        maskInputFn: text => '*'.repeat(String(text || '').length),
        selectMaskingFn: () => 'masked',
        maskTextSelector: 'body, body *',
        maskTextFn: redactText,
        maskAttributeFn: maskAttribute,
        blockSelector: 'form, input[type="file"], [contenteditable], iframe, [data-private], [data-analytics-ignore], [data-replay-private], .ph-no-capture',
        recordCrossOriginIframes: false, recordBody: false, recordHeaders: false,
        maskCapturedNetworkRequestFn: () => null
      },
      disable_surveys: true, advanced_disable_flags: false, advanced_disable_feature_flags: true, disable_capture_url_hashes: true, logs: { captureConsoleLogs: false },
      cross_subdomain_cookie: false, before_send: sanitizeEvent
    });
    window.posthog.opt_in_capturing?.();
    window.posthog.capture('$pageview', { site, site_slug: siteSlug });
  }
  function once(el) {
    if (!el || typeof el !== 'object') return false;
    const now = Date.now(); if (recent.has(el) && now - recent.get(el) < 1500) return false;
    recent.set(el, now); return true;
  }
  function capture(name, props) {
    if (!isLive || consent !== 'yes' || !initialized) return;
    try {
      const ph=window.posthog;
      if (!ph || typeof ph.capture !== 'function' || ph.has_opted_out_capturing?.()) return;
      ph.capture(name, { site, site_slug: siteSlug, ...props }, { transport: 'sendBeacon', send_instantly: true });
    } catch (_) {}
  }
  function validWhatsApp(href) {
    try { const u = new URL(href,location.href); return u.protocol === 'https:' && allowedWhatsApp.has(u.hostname); } catch (_) { return false; }
  }
  function locationFor(link) {
    if (allowedLocations.has(link.dataset.ctaLocation)) return link.dataset.ctaLocation;
    if (link.closest('footer')) return 'footer';
    if (link.closest('header, nav')) return 'header';
    if (link.closest('.floating-whatsapp, .whatsapp-float, .whatsapp-floating, .floating-cta, .whatsapp-fixed')) return 'floating';
    if (link.closest('.hero, #inicio, #hero')) return 'hero';
    if (link.closest('#contacto, #consulta, .contact, .contacto, .contact-section, #presupuesto')) return 'contact';
    if (link.closest('#servicios, .services, .servicios')) return 'services';
    if (pagePath().startsWith('/blogs/')) return 'blog';
    return 'other';
  }
  document.addEventListener('click', event => {
    if (!event.isTrusted || event.defaultPrevented || event.button !== 0 || consent !== 'yes') return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.closest('[data-analytics-ignore]') || link.getAttribute('aria-disabled') === 'true' || !validWhatsApp(link.href) || !once(link)) return;
    capture('whatsapp_clicked', { cta_location: locationFor(link) });
  });
  function formSubmitted(form, method) {
    if (consent !== 'yes' || !methods.has(method) || !once(form)) return;
    capture('form_submitted', { method, form_id: 'contact' });
  }
  Object.defineProperty(window,'SiteConversions',{value:Object.freeze({formSubmitted})});
  if (!isLive) return;
  function setConsent(value) {
    if (value === 'yes' && navigator.globalPrivacyControl === true) return;
    consent = value;
    try { localStorage.setItem(storageKey,value); } catch (_) {}
    if (value === 'yes') { try { init(); } catch (_) {} }
    else if (initialized) { try { window.posthog?.stopSessionRecording?.(); window.posthog?.set_config?.({disable_session_recording:true}); window.posthog?.opt_out_capturing?.(); } catch (_) {} }
    if (panel) panel.hidden=true;
    if (preference) preference.textContent='Preferencias de medición';
  }
  function element(tag, text, className) {
    const e=document.createElement(tag);
    if(text) e.textContent=text;
    if(className) e.className=className;
    return e;
  }
  function mount() {
    if (!document.body || document.querySelector('.tw3-consent-panel')) return;
    panel=element('aside',null,'tw3-consent-panel');
    panel.setAttribute('aria-label','Preferencias de medición');
    panel.hidden=consent !== null;
    const msg=element('p','¿Permitís medir visitas, consultas y grabar cómo se navega el sitio con PostHog para mejorarlo? No se grabarán los datos de tus formularios. Podés cambiar tu elección.');
    const options=element('div',null,'tw3-consent-options');
    const accept=element('button','Aceptar medición y grabación');
    const deny=element('button','Rechazar');
    accept.type=deny.type='button';
    accept.disabled=navigator.globalPrivacyControl === true;
    accept.addEventListener('click',()=>setConsent('yes'));
    deny.addEventListener('click',()=>setConsent('no'));
    options.append(accept,deny); panel.append(msg,options);
    preference=element('button','Preferencias de medición','tw3-consent-pref'); preference.type='button';
    preference.addEventListener('click',()=>{panel.hidden=!panel.hidden; if(!panel.hidden && !accept.disabled) accept.focus();});
    const footer=document.querySelector('footer');
    (footer || document.body).append(preference);
    document.body.append(panel);
    if (consent === 'yes') { try { init(); } catch (_) {} }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true}); else mount();
})();