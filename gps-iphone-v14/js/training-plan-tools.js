(function(root){
  'use strict';
  const langs=['en','uk','de','ru','es','pt'],words={
    cardio:['Run / cycling','Біг / велосипед','Laufen / Radfahren','Бег / велосипед','Carrera / ciclismo','Corrida / ciclismo'],
    running:['Running','Біг','Laufen','Бег','Carrera','Corrida'],cycling:['Cycling','Велосипед','Radfahren','Велосипед','Ciclismo','Ciclismo'],
    walking:['Walking','Ходьба','Gehen','Ходьба','Caminata','Caminhada'],category:['Cardio','Кардіо','Cardio','Кардио','Cardio','Cardio'],
    format:['Training format','Формат тренування','Trainingsformat','Формат тренировки','Formato de entrenamiento','Formato de treino'],
    minutes:['Time (minutes)','Час (хвилини)','Zeit (Minuten)','Время (минуты)','Tiempo (minutos)','Tempo (minutos)'],
    km:['Distance (km, optional)','Дистанція (км, необов’язково)','Distanz (km, optional)','Дистанция (км, необязательно)','Distancia (km, opcional)','Distância (km, opcional)'],
    add:['Add','Додати','Hinzufügen','Добавить','Añadir','Adicionar'],cancel:['Cancel','Скасувати','Abbrechen','Отмена','Cancelar','Cancelar'],
    today:['Today','Сьогодні','Heute','Сегодня','Hoy','Hoje'],prev:['Previous week','Попередній тиждень','Vorherige Woche','Предыдущая неделя','Semana anterior','Semana anterior'],next:['Next week','Наступний тиждень','Nächste Woche','Следующая неделя','Semana siguiente','Próxima semana'],
    move:['Move training','Перенести тренування','Training verschieben','Перенести тренировку','Mover entrenamiento','Mover treino'],
    moved:['Scheduled for','Заплановано на','Geplant für','Запланировано на','Programado para','Agendado para'],
    open:['Open training','Відкрити тренування','Training öffnen','Открыть тренировку','Abrir entrenamiento','Abrir treino'],
    failed:['Not saved. Please retry.','Не збережено. Повтори спробу.','Nicht gespeichert. Bitte erneut versuchen.','Не сохранено. Повторите попытку.','No guardado. Inténtalo de nuevo.','Não guardado. Tente novamente.']};
  function lang(){return (root.PACCoachScopes?.language?.()||localStorage.getItem('pac_lang')||document.documentElement.lang||'en').slice(0,2);}
  function t(key){return words[key]?.[Math.max(0,langs.indexOf(lang()))]||key;}
  function iso(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
  function date(week,day=0){const d=new Date(week+'T12:00:00');d.setDate(d.getDate()+day);return iso(d);}
  function monday(value){const d=new Date(value+'T12:00:00');d.setDate(d.getDate()-(d.getDay()+6)%7);return iso(d);}
  function cardioButton(host,stage,library,add,activity){
    if(stage!=='Main Training')return;
    const b=document.createElement('button');b.type='button';b.className='gold-button modal-exercise-add-btn';b.textContent=t('add');host.append(b);
    b.onclick=()=>{const dialog=document.createElement('dialog');dialog.className='pac-training-dialog';
      const form=document.createElement('form');dialog.append(form);const type=document.createElement('select');type.setAttribute('aria-label',t('cardio'));
      for(const value of ['running','cycling','walking'])type.add(new Option(t(value),value));type.value=activity||'running';form.append(type);
      function input(key,required,max){const label=document.createElement('label');label.textContent=t(key);const x=document.createElement('input');x.type='number';x.min='0.1';x.step='0.1';x.max=String(max);x.required=required;label.append(x);form.append(label);return x;}
      const minutes=input('minutes',true,1440),km=input('km',false,1000),save=document.createElement('button'),cancel=document.createElement('button');save.textContent=t('add');save.type='submit';cancel.textContent=t('cancel');cancel.type='button';cancel.onclick=()=>dialog.close();form.append(save,cancel);
      form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;
        const name_i18n=Object.fromEntries(langs.map((l,i)=>[l,words[type.value][i]]));
        const ex={name:name_i18n.en,name_i18n,contentVersion:'cardio-v1',executionMode:'running',activityType:type.value,stage,category:'Cardio',
          timer:{sets:1,workSec:Math.round(Number(minutes.value)*60),restSec:0},...(km.value?{distanceMeters:Number(km.value)*1000}:{})};
        // Use the same picker insertion and plan format as every other exercise.
        library[stage]||={};const old=library[stage].Cardio;library[stage].Cardio={exercises:[ex]};
        try{add(b,ex.name,stage,'Cardio');dialog.close();}finally{if(old)library[stage].Cardio=old;else delete library[stage].Cardio;}
      };dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal();};
  }
  function dailyLink(week,day){const u=new URL(location.href);u.pathname=u.pathname.replace(/[^/]+$/,'daily-individual.html');u.searchParams.set('weekId',week);u.searchParams.set('dayIdx',String(day));return u.toString();}
  async function weeks(uid){const s=await root.firebase.firestore().collection('weekly_plans').where('userId','==',uid).get();return s.docs.map(d=>d.data()).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d.weekId));}
  function appointments(rows,target){const out=[];for(const row of rows)for(let day=0;day<7;day++){const original=date(row.weekId,day),scheduled=row.trainingDates?.['day'+day]||original;if(scheduled===target)out.push({week:row.weekId,day,scheduled,original});}return out;}
  async function move(uid,week,day,target){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(target)||date(target)!==target||!Number.isInteger(day)||day<0||day>6)throw Error('INVALID_DATE');
    const db=root.firebase.firestore(),ref=db.collection('weekly_plans').doc(uid+'_'+week);
    await db.runTransaction(async tx=>{const snap=await tx.get(ref);if(!snap.exists)throw Error('PLAN_NOT_SAVED');tx.update(ref,{['trainingDates.day'+day]:target,updatedAt:root.firebase.firestore.FieldValue.serverTimestamp()});});
  }
  function moveButton(host,uid,week,day,scheduled,after){
    host.querySelector('.pac-day-move')?.remove();const area=document.createElement('div');area.className='pac-day-move';host.append(area);
    if(scheduled&&scheduled!==date(week,day)){const note=document.createElement('p');note.textContent=t('moved')+': '+scheduled;area.append(note);}
    const b=document.createElement('button');b.type='button';b.className='gold-button';b.textContent=t('move');area.append(b);
    b.onclick=()=>{const dialog=document.createElement('dialog');dialog.className='pac-training-dialog';const form=document.createElement('form'),input=document.createElement('input');input.type='date';input.required=true;input.value=scheduled||date(week,day);input.setAttribute('aria-label',t('moved'));const save=document.createElement('button');save.type='submit';save.textContent=t('move');const cancel=document.createElement('button');cancel.type='button';cancel.textContent=t('cancel');cancel.onclick=()=>dialog.close();const error=document.createElement('p');error.setAttribute('role','alert');form.append(input,save,cancel,error);dialog.append(form);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();form.onsubmit=async e=>{e.preventDefault();if(!form.reportValidity())return;save.disabled=true;try{await move(uid,week,day,input.value);await after();dialog.close();}catch(e){error.textContent=t('failed');save.disabled=false;}};};
  }
  async function assignedSchedule(data){
    if(Object.keys(data.microcycle||{}).length||!data.sourceTemplateId)return data.microcycle||{};
    const snap=await root.firebase.firestore().collection('week_templates_published').doc(data.sourceTemplateId).get();
    if(!snap.exists)return {};
    const template=snap.data()||{};
    if(template.ownerCoachId!==data.ownerCoachId||template.scopeId!==data.sourceScopeId)return {};
    const mode=String(data.sourceTemplateMode||template.mode||'standard').toLowerCase();
    return (template[mode]||template).microcyclePreview||{};
  }
  function dayFormat(host,value,onchange,offseason=false){
    if(!host)return;host.querySelector('.pac-day-format')?.remove();const valid=['GYM','OUTDOOR','GYM + OUTDOOR'];value=valid.includes(value)?value:'';
    const badge=host.querySelector('.md-status, #status-pill');
    const shade=offseason?({'GYM':'gym','OUTDOOR':'outdoor','GYM + OUTDOOR':'mixed'}[value]||''):'';
    if(badge){if(shade)badge.dataset.trainingFormat=shade;else delete badge.dataset.trainingFormat;}
    if(!onchange&&!value)return;const node=document.createElement(onchange?'select':'span');node.className='pac-day-format';if(shade)node.dataset.trainingFormat=shade;node.setAttribute('aria-label',t('format'));node.title=t('format');
    if(onchange){for(const v of ['',...valid])node.add(new Option(v||'—',v));node.value=value;node.onchange=()=>onchange(node.value);node.onclick=e=>e.stopPropagation();}
    else node.textContent=value;host.append(node);
  }
  root.PACTrainingTools={t,iso,date,monday,cardioButton,weeks,appointments,move,moveButton,dailyLink,dayFormat,assignedSchedule};
})(window);
