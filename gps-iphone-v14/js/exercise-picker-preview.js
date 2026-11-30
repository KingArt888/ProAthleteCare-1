// Shared inline preview for coach templates and personal Weekly.
(function(){
const _weekLang=()=>document.documentElement.lang||localStorage.getItem("pac_lang")||"uk";
const localizeExerciseName=ex=>ex?.name_i18n?.[_weekLang()]||ex?.name||String(ex||"");
function coachPreviewLabel(key) {
  const text = {
    view:['Переглянути вправу','Preview exercise','Übung ansehen','Посмотреть упражнение','Ver ejercicio','Ver exercício'],
    close:['Закрити','Close','Schließen','Закрыть','Cerrar','Fechar'],
    missing:['Демонстрація недоступна','Demo unavailable','Demo nicht verfügbar','Демонстрация недоступна','Demostración no disponible','Demonstração indisponível']
  };
  return text[key][Math.max(0,['uk','en','de','ru','es','pt'].indexOf(_weekLang()))];
}

function coachDrillThumbnail(ex) {
  const drill = ex.tacticalDrill || {}, ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const width = Number(drill.stage?.width) || 1536, height = Number(drill.stage?.height) || 1024;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`); svg.setAttribute('aria-hidden','true');
  const shape = (tag, attrs) => {const node = document.createElementNS(ns,tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));svg.append(node);return node;};
  shape('rect',{width,height,fill:'#163d31'});
  shape('rect',{x:width*.04,y:height*.06,width:width*.92,height:height*.88,fill:'none',stroke:'#bdd5c1','stroke-width':8});
  // Lightweight layout overview, not a second animation renderer.
  for(const item of (drill.objects || [])) {
    let data = item.konva;
    if(typeof data === 'string') {try {data=JSON.parse(data);}catch {continue;}}
    const a=data?.attrs || {}, kind=String(item.meta?.kind || ''), x=Number(a.x)||0, y=Number(a.y)||0;
    if(Array.isArray(a.points) && a.points.length>=4 && a.points.every(Number.isFinite)) {
      const points=[];for(let i=0;i+1<a.points.length;i+=2)points.push(`${x+a.points[i]},${y+a.points[i+1]}`);
      shape('polyline',{points:points.join(' '),fill:'none',stroke:'#ffc72c','stroke-width':12});
    } else if(kind !== 'text') {
      shape('circle',{cx:x,cy:y,r:kind.includes('ball')?15:22,fill:kind.includes('player')?'#6dbbff':kind.includes('ball')?'#fff':'#ffc72c',stroke:'#111','stroke-width':5});
    }
  }
  return svg;
}

function coachExercisePreview(ex) {
  const mediaURL = value => {
    if (!value) return '';
    try { const url = new URL(value, location.href); return url.origin === location.origin && /^https?:$/.test(url.protocol) ? url.href : ''; }
    catch { return ''; }
  };
  const poster = mediaURL(ex.videoPoster), source = mediaURL(ex.videoUrl);
  const drillId = ex.drillId || ex.tacticalDrill?.id || (String(ex.videoKey || '').startsWith('drill:') ? ex.videoKey.slice(6) : '');
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'coach-exercise-preview-icon';
  button.setAttribute('aria-label', `${coachPreviewLabel('view')}: ${localizeExerciseName(ex)}`);
  button.title = button.getAttribute('aria-label');
  const label = document.createElement('span'); label.className = 'coach-exercise-preview-play'; label.textContent = source || drillId ? '▶' : '—';
  if (drillId) button.append(coachDrillThumbnail(ex));
  else if (poster) {
    const image = document.createElement('img'); image.src = poster; image.alt = ''; image.loading = 'lazy'; image.decoding = 'async';
    image.onerror = () => image.remove(); button.append(image);
  }
  button.append(label);
  if (source || drillId) {
    let media = null, visibility = null, mutations = null;
    const stop = () => {
      visibility?.disconnect(); mutations?.disconnect();
      if (media?.tagName === 'VIDEO') {media.pause();media.removeAttribute('src');media.load();}
      if (media?.tagName === 'IFRAME') media.src = 'about:blank';
      media?.remove(); media = null; label.textContent = '▶'; button.setAttribute('aria-pressed','false');
      if (coachExercisePreview.stopActive === stop) coachExercisePreview.stopActive = null;
    };
    const start = () => {
      if (media) return;
      coachExercisePreview.stopActive?.(); coachExercisePreview.stopActive = stop;
      if (drillId) {
        media = document.createElement('iframe'); media.title = localizeExerciseName(ex);
        media.src = `drill-player.html?id=${encodeURIComponent(drillId)}&embed=1&autoplay=1`;
        media.tabIndex = -1; media.setAttribute('allow','autoplay');
      } else {
        media = document.createElement('video'); media.muted = true; media.loop = true; media.playsInline = true;
        media.preload = 'none'; media.src = source; if (poster) media.poster = poster;
        media.onerror = () => {stop();button.title = coachPreviewLabel('missing');};
      }
      media.className = 'coach-inline-motion'; button.append(media);label.textContent = 'Ⅱ';button.setAttribute('aria-pressed','true');
      if (media.tagName === 'VIDEO') media.play().catch(() => {if(media){stop();button.title=coachPreviewLabel('view');}});
      visibility = new IntersectionObserver(entries => {if(entries.some(entry=>!entry.isIntersecting))stop();});visibility.observe(button);
      mutations = new MutationObserver(() => {if(!button.isConnected || !button.getClientRects().length)stop();});
      mutations.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['style','hidden','class']});
    };
    button.addEventListener('pointerenter', event => {if(event.pointerType==='mouse')start();});
    button.addEventListener('pointerleave', event => {if(event.pointerType==='mouse')stop();});
    button.addEventListener('focus',start); button.addEventListener('blur',stop);
    button.onclick = start;
    return button;
  }
  button.onclick = () => {
    const dialog = document.createElement('dialog'); dialog.className = 'coach-video-dialog';
    const heading = document.createElement('h3'); heading.id = 'coach-video-title'; heading.textContent = localizeExerciseName(ex);
    dialog.setAttribute('aria-labelledby', heading.id);
    const close = document.createElement('button'); close.type = 'button'; close.textContent = coachPreviewLabel('close'); close.onclick = () => dialog.close();
    const message = document.createElement('p'); message.setAttribute('role','status');
    const video = document.createElement('video'); video.controls = true; video.playsInline = true; video.preload = 'none';
    if (poster) video.poster = poster;
    dialog.append(heading);
    let frame = null;
    if (drillId) {
      frame = document.createElement('iframe'); frame.title = localizeExerciseName(ex);
      frame.src = `drill-player.html?id=${encodeURIComponent(drillId)}&embed=1`;
      dialog.classList.add('coach-video-dialog--drill'); dialog.append(frame);
    } else if (source) {
      video.src = source; video.onerror = () => {message.textContent = coachPreviewLabel('missing');}; dialog.append(video);
    } else message.textContent = coachPreviewLabel('missing');
    dialog.append(message, close); document.body.append(dialog);
    dialog.addEventListener('close', () => {video.pause();video.removeAttribute('src');video.load();if(frame)frame.src='about:blank';dialog.remove();button.focus();});
    dialog.showModal();
  };
  return button;
}

window.PACExercisePreview=coachExercisePreview;
})();
