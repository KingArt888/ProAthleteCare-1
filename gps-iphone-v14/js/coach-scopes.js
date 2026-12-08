/* Shared scope identity and recipient delivery for the existing coach planners. */
(function (root) {
  'use strict';
  const words = {"copyWeek":["Copy week","Копіювати тиждень","Woche kopieren","Копировать неделю","Copiar semana","Copiar semana"],"copyHint":["Select destination weeks. Independent drafts; publish separately.","Виберіть цільові тижні. Окремі чернетки; публікація окремо.","Zielwochen wählen. Unabhängige Entwürfe; separat veröffentlichen.","Выберите недели. Отдельные черновики; публикация отдельно.","Elige semanas. Borradores independientes; publica por separado.","Selecione semanas. Rascunhos independentes; publique separadamente."],"replaceDrafts":["Replace existing drafts (published plans stay unchanged)","Замінити наявні чернетки (опубліковані плани залишаться)","Vorhandene Entwürfe ersetzen (veröffentlichte Pläne bleiben)","Заменить черновики (опубликованные планы сохранятся)","Reemplazar borradores (planes publicados sin cambios)","Substituir rascunhos (planos publicados sem alterações)"],"copyDone":["Drafts created","Чернетки створено","Entwürfe erstellt","Черновики созданы","Borradores creados","Rascunhos criados"],"chooseWeeks":["Select at least one destination week.","Виберіть хоча б один цільовий тиждень.","Mindestens eine Zielwoche auswählen.","Выберите хотя бы одну неделю.","Selecciona al menos una semana.","Selecione pelo menos uma semana."],"occupiedWeeks":["Existing weeks: confirm draft replacement.","Тижні вже заповнені: підтвердьте заміну чернеток.","Wochen bereits belegt: Entwurfsersetzung bestätigen.","Недели заполнены: подтвердите замену черновиков.","Semanas ocupadas: confirma reemplazar borradores.","Semanas ocupadas: confirme substituir rascunhos."],"addDate":["Add date","Додати дату","Datum hinzufügen","Добавить дату","Añadir fecha","Adicionar data"],"updateHint":["Publishing also adds new exercises to plans from this template. Existing exercises, progress and moved dates are preserved.","Публікація також додасть нові вправи до планів із цього шаблону. Наявні вправи, прогрес і перенесення зберігаються.","Veröffentlichen ergänzt neue Übungen aus dieser Vorlage. Bestehende Übungen, Fortschritt und verschobene Termine bleiben erhalten.","Публикация добавит новые упражнения из этого шаблона. Старые упражнения, прогресс и переносы сохраняются.","Publicar añade ejercicios nuevos de esta plantilla. Se conservan ejercicios, progreso y fechas trasladadas.","Publicar adiciona exercícios novos deste modelo. Exercícios, progresso e datas transferidas são preservados."],"deliveryResult":["Assigned / updated / unchanged","Призначено / доповнено / без змін","Zugewiesen / ergänzt / unverändert","Назначено / дополнено / без изменений","Asignados / actualizados / sin cambios","Atribuídos / atualizados / sem alterações"],
    unavailable:['Teams and groups could not be loaded. Check access and deployed Firestore rules.','Не вдалося завантажити команди та групи. Перевірте доступ і розгорнуті правила Firestore.','Teams und Gruppen konnten nicht geladen werden. Zugriff und bereitgestellte Firestore-Regeln prüfen.','Не удалось загрузить команды и группы. Проверьте доступ и опубликованные правила Firestore.','No se pudieron cargar equipos y grupos. Comprueba el acceso y las reglas de Firestore publicadas.','Não foi possível carregar equipes e grupos. Verifique o acesso e as regras do Firestore publicadas.'],
    retry:['Retry','Повторити','Erneut versuchen','Повторить','Reintentar','Tentar novamente'],
    noScope:['Without a team / group','Без команди / групи','Ohne Team / Gruppe','Без команды / группы','Sin equipo / grupo','Sem equipe / grupo'],
    inviteTarget:['Invite to','Запросити до','Einladen zu','Пригласить в','Invitar a','Convidar para'],
    title:['Teams & groups','Команди та групи','Teams und Gruppen','Команды и группы','Equipos y grupos','Equipes e grupos'],
    default:['Default / individual clients','Типовий / індивідуальні клієнти','Standard / Einzelkunden','Обычный / индивидуальные клиенты','Predeterminado / clientes individuales','Padrão / clientes individuais'],
    team:['Team','Команда','Team','Команда','Equipo','Equipe'], group:['Group','Група','Gruppe','Группа','Grupo','Grupo'],
    name:['Name','Назва','Name','Название','Nombre','Nome'], create:['Create','Створити','Erstellen','Создать','Crear','Criar'],
    save:['Save members','Зберегти учасників','Mitglieder speichern','Сохранить участников','Guardar miembros','Salvar membros'],
    all:['All my clients','Усі мої клієнти','Alle meine Kunden','Все мои клиенты','Todos mis clientes','Todos os meus clientes'],
    selected:['Selected athletes','Вибрані атлети','Ausgewählte Athleten','Выбранные атлеты','Atletas seleccionados','Atletas selecionados'],
    recipients:['Recipients','Одержувачі','Empfänger','Получатели','Destinatarios','Destinatários'],
    publish:['Publish','Опублікувати','Veröffentlichen','Опубликовать','Publicar','Publicar'], cancel:['Cancel','Скасувати','Abbrechen','Отмена','Cancelar','Cancelar'],
    protected:['Existing athlete plans are preserved. Assigned / preserved:','Наявні плани збережено. Призначено / збережено:','Bestehende Pläne bleiben erhalten. Zugewiesen / beibehalten:','Существующие планы сохранены. Назначено / сохранено:','Se conservan los planes existentes. Asignados / conservados:','Planos existentes preservados. Atribuídos / preservados:'],
    error:['Unable to complete. Check access and try again.','Не вдалося завершити. Перевірте доступ і повторіть.','Nicht abgeschlossen. Zugriff prüfen und erneut versuchen.','Не удалось завершить. Проверьте доступ и повторите.','No se pudo completar. Comprueba el acceso e inténtalo de nuevo.','Não foi possível concluir. Verifique o acesso e tente novamente.'],
    invite:['Invitation','Запрошення','Einladung','Приглашение','Invitación','Convite'],
    request:['Request to join','Запит на приєднання','Beitritt anfragen','Запросить вступление','Solicitar acceso','Solicitar entrada'],
    login:['Sign in / register, then return here','Увійдіть / зареєструйтесь і поверніться сюди','Anmelden / registrieren, dann hierher zurückkehren','Войдите / зарегистрируйтесь и вернитесь сюда','Inicia sesión / regístrate y vuelve aquí','Entre / registre-se e volte aqui'],
    pending:['Waiting for coach approval','Очікує підтвердження тренера','Wartet auf Trainerfreigabe','Ожидает подтверждения тренера','Pendiente de aprobación del entrenador','Aguardando aprovação do treinador'],
    approve:['Approve','Підтвердити','Genehmigen','Подтвердить','Aprobar','Aprovar']
  };
  Object.assign(words,{
    unavailable:['Groups are temporarily unavailable. Please try again later.','Групи тимчасово недоступні. Спробуйте пізніше.'],
    setup:['Create a group → open its plan → invite athletes.','Створіть групу → відкрийте її план → запросіть гравців.'],
    example:['e.g. Winter · Forwards','Наприклад: Зима · Нападники'],
    openPlan:['Open group plan','Відкрити план групи'],
    copy:['Copy invitation','Копіювати запрошення'],
    copied:['Link copied','Посилання скопійовано'],
    inviteHint:['Valid for up to 7 days. Athletes sign in and request to join; you approve them here. Publish the group plan after approving its members.','Діє до 7 днів. Гравці входять і подають запит; ви підтверджуєте їх тут. Після підтвердження учасників опублікуйте план групи.'],
    members:['Group members','Учасники групи'],
    empty:['No athletes yet. Share an invitation to this group.','Гравців поки немає. Надішліть запрошення до цієї групи.'],
    choose:['Select a group','Виберіть групу']
  });
  const additionalTranslations = {
  "unavailable": [
    "Gruppen sind vorübergehend nicht verfügbar. Bitte später erneut versuchen.",
    "Группы временно недоступны. Попробуйте позже.",
    "Los grupos no están disponibles temporalmente. Inténtalo más tarde.",
    "Os grupos estão temporariamente indisponíveis. Tente novamente mais tarde."
  ],
  "setup": [
    "Gruppe erstellen, ihren Plan öffnen und Athleten einladen.",
    "Создайте группу, откройте её план и пригласите игроков.",
    "Crea un grupo, abre su plan e invita a los atletas.",
    "Crie um grupo, abra o plano e convide os atletas."
  ],
  "example": [
    "z. B. Winter · Stürmer",
    "Например: Зима · Нападающие",
    "Por ejemplo: Invierno · Delanteros",
    "Por exemplo: Inverno · Avançados"
  ],
  "openPlan": [
    "Gruppenplan öffnen",
    "Открыть план группы",
    "Abrir plan del grupo",
    "Abrir plano do grupo"
  ],
  "copy": [
    "Einladung kopieren",
    "Копировать приглашение",
    "Copiar invitación",
    "Copiar convite"
  ],
  "copied": [
    "Link kopiert",
    "Ссылка скопирована",
    "Enlace copiado",
    "Link copiado"
  ],
  "inviteHint": [
    "Bis zu 7 Tage gültig. Athleten melden sich an und beantragen den Beitritt; Sie bestätigen ihn hier. Veröffentlichen Sie den Gruppenplan nach der Bestätigung der Mitglieder.",
    "Действует до 7 дней. Игроки входят и подают заявку; вы подтверждаете её здесь. Опубликуйте план группы после подтверждения участников.",
    "Válida hasta 7 días. Los atletas inician sesión y solicitan unirse; tú los apruebas aquí. Publica el plan después de aprobar a los miembros.",
    "Válido por até 7 dias. Os atletas entram e solicitam adesão; você aprova aqui. Publique o plano após aprovar os membros."
  ],
  "members": [
    "Gruppenmitglieder",
    "Участники группы",
    "Miembros del grupo",
    "Membros do grupo"
  ],
  "empty": [
    "Noch keine Athleten. Teilen Sie eine Einladung zu dieser Gruppe.",
    "Игроков пока нет. Отправьте приглашение в эту группу.",
    "Todavía no hay atletas. Comparte una invitación a este grupo.",
    "Ainda não há atletas. Compartilhe um convite para este grupo."
  ],
  "choose": [
    "Gruppe auswählen",
    "Выберите группу",
    "Seleccionar grupo",
    "Selecionar grupo"
  ]
};
  for (const [key, values] of Object.entries(additionalTranslations)) words[key] = words[key].slice(0, 2).concat(values);
  Object.assign(words,{"subgroups":["Team groups","Групи команди","Gruppen des Teams","Группы команды","Grupos del equipo","Grupos da equipe"],"attach":["Add existing group","Додати наявну групу","Bestehende Gruppe hinzufügen","Добавить существующую группу","Añadir grupo existente","Adicionar grupo existente"],"joinIntro":["Use your existing account or register once. Your invitation will stay with you through email confirmation and onboarding.","Увійдіть у наявний акаунт або зареєструйтесь один раз. Запрошення збережеться під час підтвердження пошти та онбордингу.","Melden Sie sich mit Ihrem bestehenden Konto an oder registrieren Sie sich einmal. Ihre Einladung bleibt während der E-Mail-Bestätigung und Einrichtung erhalten.","Войдите в существующий аккаунт или зарегистрируйтесь один раз. Приглашение сохранится при подтверждении почты и настройке профиля.","Inicia sesión con tu cuenta o regístrate una vez. La invitación se conservará durante la confirmación del correo y la configuración.","Entre com sua conta ou registre-se uma vez. O convite será mantido durante a confirmação do e-mail e a configuração."],"signIn":["Sign in / register","Увійти / зареєструватись","Anmelden / registrieren","Войти / зарегистрироваться","Iniciar sesión / registrarse","Entrar / registrar-se"],"finishProfile":["Confirm email and complete your profile","Підтвердити пошту та завершити профіль","E-Mail bestätigen und Profil vervollständigen","Подтвердить почту и завершить профиль","Confirmar correo y completar perfil","Confirmar e-mail e concluir perfil"],"expired":["This invitation is unavailable or expired. Ask your coach for a new link.","Запрошення недоступне або прострочене. Попросіть тренера надати нове посилання.","Diese Einladung ist nicht verfügbar oder abgelaufen. Bitten Sie Ihren Trainer um einen neuen Link.","Приглашение недоступно или просрочено. Попросите тренера прислать новую ссылку.","La invitación no está disponible o ha caducado. Pide otro enlace a tu entrenador.","O convite está indisponível ou expirou. Peça um novo link ao treinador."],"wrongAccount":["Use an athlete account to join this group.","Для вступу до групи використайте акаунт гравця.","Verwenden Sie ein Athletenkonto, um dieser Gruppe beizutreten.","Для вступления в группу используйте аккаунт игрока.","Usa una cuenta de atleta para unirte al grupo.","Use uma conta de atleta para entrar no grupo."],"switchAccount":["Use another account","Увійти іншим акаунтом","Anderes Konto verwenden","Войти в другой аккаунт","Usar otra cuenta","Usar outra conta"],"joined":["Membership confirmed. Open your plan.","Участь підтверджено. Відкрийте свій план.","Mitgliedschaft bestätigt. Öffnen Sie Ihren Plan.","Участие подтверждено. Откройте свой план.","Membresía confirmada. Abre tu plan.","Participação confirmada. Abra seu plano."],"myPlan":["Open my plan","Відкрити мій план","Meinen Plan öffnen","Открыть мой план","Abrir mi plan","Abrir meu plano"],"loading":["Loading invitation…","Завантаження запрошення…","Einladung wird geladen…","Загрузка приглашения…","Cargando invitación…","Carregando convite…"]});
  words.futureMembers=['New members receive published plans after coach approval. Existing plans are preserved.','Нові учасники отримають опубліковані плани після підтвердження тренером. Наявні плани зберігаються.','Neue Mitglieder erhalten veröffentlichte Pläne nach Trainerfreigabe. Bestehende Pläne bleiben erhalten.','Новые участники получат опубликованные планы после подтверждения тренером. Существующие планы сохраняются.','Los nuevos miembros reciben los planes publicados tras la aprobación. Se conservan los planes existentes.','Novos membros recebem os planos publicados após aprovação. Os planos existentes são preservados.'];
  const languages = ['en','uk','de','ru','es','pt'];
  const normalizeLanguage = value => String(value || '').toLowerCase().split('-')[0].replace('ua','uk');
  const requestedLanguage = normalizeLanguage(new URLSearchParams(root.location?.search || '').get('lang'));
  if (languages.includes(requestedLanguage)) { try { root.localStorage.setItem('pac_lang', requestedLanguage); } catch {} }
  function language() {
    let saved;try { saved=normalizeLanguage(root.localStorage?.getItem('pac_lang')); } catch {}
    if(languages.includes(saved))return saved;
    if(languages.includes(requestedLanguage))return requestedLanguage;
    const browser=normalizeLanguage(root.navigator?.language);return languages.includes(browser)?browser:'en';
  }
  function t(key) { return words[key]?.[languages.indexOf(language())] || words[key]?.[0] || key; }
  function scope() { return new URLSearchParams(root.location.search).get('scope') || ''; }
  function docId(coach, week, id=scope()) { return id ? `${coach}_scope_${encodeURIComponent(id)}_${week}` : `${coach}_${week}`; }
  function storageKey(coach, week, key) { const actor=root.firebase?.auth().currentUser?.uid;return `pacCoach:${coach}${actor&&actor!==coach?':actor:'+actor:''}:${scope()||'default'}:${week}:${key}`; }
  function db() { return root.firebase.firestore(); }
  function owner() { const p=new URLSearchParams(root.location.search); return p.get('asAdmin')==='1'&&p.get('coachId') ? p.get('coachId') : root.firebase.auth().currentUser?.uid; }
  function meta() { return {scopeId:scope()}; }
  function option(select,value,label) { const o=document.createElement('option'); o.value=value;o.textContent=label;select.append(o); }
  root.document?.addEventListener('pointerdown',event=>{const open=document.querySelector('.coach-invite[open]');if(open&&!open.contains(event.target))open.open=false;});
  root.document?.addEventListener('keydown',event=>{if(event.key==='Escape'){const open=document.querySelector('.coach-invite[open]');if(open){open.open=false;open.querySelector('summary')?.focus();}}});
  function el(tag,text,parent) { const e=document.createElement(tag);if(text)e.textContent=text;if(parent)parent.append(e);return e; }
  function button(text,parent,fn) { const b=el('button',text,parent);b.type='button';b.className='ud-btn';b.onclick=async()=>{b.disabled=true;try{await fn();}catch(e){console.error(e);alert(t('error'));}finally{b.disabled=false;}};return b; }
  let plannerOwner = '';
  function resolvedOwner(fallback) { return plannerOwner || fallback; }
  async function scopes(coach) { const s=await db().collection('coach_scopes').where('ownerCoachId','==',coach).get();const own=s.docs.map(d=>({id:d.id,...d.data()}));const shared=root.PACTeamStaff&&coach===root.firebase.auth().currentUser?.uid?await root.PACTeamStaff.scopes(coach):[];return [...new Map([...own,...shared].map(g=>[g.id,g])).values()]; }
  async function clients(coach) { const s=await db().collection('users').where('coachId','==',coach).get();return s.docs.filter(d=>d.data().role!=='coach').map(d=>({id:d.id,...d.data()})); }
  words.addMembers=['Add members','Додати учасників','Mitglieder hinzufügen','Добавить участников','Añadir miembros','Adicionar membros'];
  words.findMember=['Search by name or email','Пошук за ім’ям або email','Nach Name oder E-Mail suchen','Поиск по имени или email','Buscar por nombre o correo','Pesquisar por nome ou email'];
  words.unnamed=['Name not set','Ім’я не вказане','Name fehlt','Имя не указано','Nombre sin indicar','Nome não definido'];
  words.memberPlan=['Open athlete plan','Відкрити план спортсмена','Athletenplan öffnen','Открыть план спортсмена','Abrir plan del atleta','Abrir plano do atleta'];
  words.removeMember=['Remove from this team/group on save','Прибрати з цієї команди/групи після збереження','Beim Speichern aus diesem Team/dieser Gruppe entfernen','Убрать из этой команды/группы после сохранения','Quitar de este equipo/grupo al guardar','Remover desta equipa/grupo ao guardar'];
  function memberName(r){return [[r.firstName,r.lastName].filter(Boolean).join(' '),r.displayName,r.fullName,r.name].find(n=>typeof n==='string'&&n.trim()&&!n.includes('@'))?.trim()||t('unnamed');}
  function label(s) {return `${t(s.kind)}: ${s.name}`;}
  async function memberIds(id) { return (await db().collection('coach_scopes').doc(id).collection('members').get()).docs.map(d=>d.id); }
  async function recipients(coach,id,rows) {
    if(!id)return rows;
    const s=await db().collection('coach_scopes').doc(id).get();
    if(!s.exists||s.data().ownerCoachId!==coach)throw Error('SCOPE_ACCESS');
    const ids=new Set(await memberIds(id));
    return rows.filter(r=>ids.has(r.id));
  }
  async function selectRecipients(coach) {
    const list=await scopes(coach), rows=await clients(coach);
    const dialog=el('dialog',null,document.body);dialog.className='ud-card';dialog.style.cssText='max-width:560px;width:90%;max-height:85vh;overflow:auto;background:#15191f;color:white';
    el('h2',t('recipients'),dialog);const select=el('select',null,dialog);select.style.width='100%';select.setAttribute('aria-label',t('recipients'));
    // A scoped template may only be delivered inside its scope.
    if(!scope()){option(select,'',t('all'));option(select,'selected',t('selected'));}
    list.filter(s=>!scope()||s.id===scope()).forEach(s=>option(select,s.id,label(s)));
    if(scope()&&!select.options.length){dialog.remove();throw Error('SCOPE_ACCESS');}
    if(scope())el('p',t('futureMembers'),dialog);
    el('p',t('updateHint'),dialog);
    const box=el('div',null,dialog);
    rows.forEach(r=>{const l=el('label',null,box);l.style.display='block';const c=el('input',null,l);c.type='checkbox';c.value=r.id;l.append(document.createTextNode(memberName(r)));});
    const refresh=()=>{box.hidden=select.value!=='selected';};select.onchange=refresh;refresh();
    return new Promise(resolve=>{let settled=false;const finish=v=>{if(settled)return;settled=true;dialog.close();dialog.remove();resolve(v);};
      dialog.addEventListener('cancel',e=>{e.preventDefault();finish(null);});
      button(t('cancel'),dialog,()=>finish(null));button(t('publish'),dialog,async()=>{
        const selected=select.value==='selected'?rows.filter(r=>Array.from(box.querySelectorAll('input:checked')).some(c=>c.value===r.id)):await recipients(coach,select.value,rows);
        if(!selected.length&&!scope())throw Error('NO_RECIPIENTS');finish(selected);
      });dialog.showModal();});
  }
  function sourceExerciseKeys(plan){
    const keys=[];for(const [key,value] of Object.entries(plan||{}))(Array.isArray(value)?value:[value]).forEach((v,i)=>{for(const e of v?.exercises||[])keys.push(JSON.stringify([key,i,e.planItemId||e.stage+":"+(e.name||e.id||e.videoKey||"")]));});return keys;
  }
  function appendNewExercises(existing,incoming,known=[]){
    const result=JSON.parse(JSON.stringify(existing||{}));let added=0;
    const identity=e=>JSON.stringify([e.stage||'',e.name||e.exerciseId||e.id||e.drillId||e.videoKey||'']);
    for(const [key,value] of Object.entries(incoming||{})){
      const variants=Array.isArray(value)?value:[value];
      variants.forEach((source,index)=>{
        if(!Array.isArray(source?.exercises))return;
        let target=Array.isArray(result[key])?result[key][index]:index===0?result[key]:null;
        if(!target){const slots=Array.isArray(result[key])?result[key]:result[key]?[result[key]]:[];while(slots.length<=index)slots.push({exercises:[]});target=slots[index];result[key]=slots;if(source.trainingFormat)target.trainingFormat=source.trainingFormat;}
        target.exercises||=[];
        const used=new Set();
        for(const ex of source.exercises){
          let found=target.exercises.findIndex((old,i)=>!used.has(i)&&ex.planItemId&&old.planItemId===ex.planItemId);
          if(found<0)found=target.exercises.findIndex((old,i)=>!used.has(i)&&identity(old)===identity(ex));
          if(found>=0){used.add(found);continue;}
          const sourceKey=JSON.stringify([key,index,ex.planItemId||ex.stage+':'+(ex.name||ex.id||ex.videoKey||'')]);
          if(known.includes(sourceKey))continue; // Respect an athlete's previously removed item.
          target.exercises.push(JSON.parse(JSON.stringify(ex)));used.add(target.exercises.length-1);added++;
        }
      });
    }
    return {planData:result,added};
  }
  // Never replace an existing prescription: it may contain overrides or completed exercise IDs.
  // Transactions make retries and overlapping group publications idempotent.
  async function deliver(coach,week,payload,rows,id=scope(),database=db(),stamp=()=>root.firebase.firestore.FieldValue.serverTimestamp(),previousPayload=null) {
    let assigned=0,preserved=0,updated=0;
    for(const row of new Map(rows.map(r=>[r.id,r])).values()) {
      const result=await database.runTransaction(async tx=>{
        const user=await tx.get(database.collection('users').doc(row.id));
        if(!user.exists||user.data().coachId!==coach)throw Error('RECIPIENT_ACCESS');
        const ref=database.collection('weekly_plans').doc(`${row.id}_${week}`), old=await tx.get(ref), data=old.exists?old.data():{};
        const mode=String(data.sourceTemplateMode||data.microcycleMode||payload.mode||'standard').toLowerCase()==='custom'?'custom':'standard';
        const block=payload[mode]||payload;
        const preview=block.microcyclePreview||payload.microcyclePreview||{};
        const hasSchedule=Object.keys(data.microcycle||{}).length>0;
        const schedule=Object.keys(preview).length?{microcycle:preview}:{};
        if(data.planData&&Object.keys(data.planData).length){
          if(data.sourceTemplateId!==docId(coach,week,id)||data.sourceScopeId!==id)return false;
          // A changed activity layout needs individual review; never move existing prescriptions.
          const sameDays=!hasSchedule||!Object.keys(preview).length||Array.from({length:7},(_,i)=>'day'+i).every(k=>(data.microcycle[k]||'TRAIN')===(preview[k]||'TRAIN'));
          const previousBlock=previousPayload?.[mode]||previousPayload;
          const known=data.sourceExerciseKeys||sourceExerciseKeys(previousBlock?.planData||data.planData);
          const merged=sameDays?appendNewExercises(data.planData,block.planData,known):{added:0};
          const patch={...(!hasSchedule?schedule:{}),...(merged.added?{planData:merged.planData}:{}),...(sameDays?{sourceExerciseKeys:[...new Set([...known,...sourceExerciseKeys(block.planData)])]}:{}),updatedAt:stamp()};
          if(sameDays||(!hasSchedule&&Object.keys(schedule).length))tx.update(ref,patch);
          return merged.added?'updated':false;
        }
        tx.set(ref,{userId:row.id,weekId:week,sourceTemplateWeekId:week,sourceTemplateMode:mode,sourceTemplateId:docId(coach,week,id),sourceScopeId:id,ownerCoachId:coach,...(!hasSchedule?schedule:{}),planData:block.planData||{},sourceExerciseKeys:sourceExerciseKeys(block.planData),lastCoachEditAt:stamp(),updatedAt:stamp()},{merge:true});
        return true;
      });if(result==='updated')updated++;else if(result)assigned++;else preserved++;
    }return {assigned,updated,preserved};
  }
  async function deliverPublishedToMembers(coach, ids, scopeIds) {
    if(!ids.length||!scopeIds.some(Boolean))return;
    const snapshots=await db().collection('week_templates_published').where('ownerCoachId','==',coach).get();
    const now=new Date();now.setDate(now.getDate()-((now.getDay()+6)%7));
    const monday=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    for(const id of scopeIds.filter(Boolean)){
      const members=new Set(await memberIds(id)),rows=ids.filter(uid=>members.has(uid)).map(id=>({id}));
      if(!rows.length)continue;
      for(const snapshot of snapshots.docs){const data=snapshot.data(),week=snapshot.id.slice(-10);
        if(data.scopeId!==id||data.autoAssignNewMembers!==true||!/^\d{4}-\d{2}-\d{2}$/.test(week)||week<monday)continue;
        await deliver(coach,week,data,rows,id);
        await snapshot.ref.update({recipientIds:root.firebase.firestore.FieldValue.arrayUnion(...rows.map(r=>r.id))});
      }
    }
  }
  async function publish(coach,week,payload) {
    if(coach!==root.firebase.auth().currentUser.uid && new URLSearchParams(root.location.search).get('asAdmin')!=='1'){alert(root.PACTeamStaff.t('ownerOnly'));return false;}
    const rows=await selectRecipients(coach);if(!rows)return false;
    const ref=db().collection('week_templates_published').doc(docId(coach,week));
    const previous=await ref.get();
    await ref.set({...payload,ownerCoachId:coach,...meta(),autoAssignNewMembers:!!scope(),recipientIds:rows.map(r=>r.id),publishedBy:root.firebase.auth().currentUser.uid,publishedAt:root.firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
    const result=await deliver(coach,week,payload,rows,scope(),db(),()=>root.firebase.firestore.FieldValue.serverTimestamp(),previous.exists?previous.data():null);
    alert(`${scope()?t('futureMembers')+'\n':''}${t('deliveryResult')} ${result.assigned} / ${result.updated} / ${result.preserved}`);return true;
  }
  async function mountPlanner(coach,beforeChange) {
    coach=owner()||coach;
    const list=await scopes(coach);if(scope()&&!list.some(s=>s.id===scope()))throw Error('SCOPE_ACCESS');
    plannerOwner=list.find(g=>g.id===scope())?.ownerCoachId || coach;
    const host=el('section',null);host.className='ud-card coach-planning-scope';const l=el('label',t('title')+' ',host),s=el('select',null,l);
    option(s,'',t('default'));list.forEach(g=>option(s,g.id,label(g)));s.value=scope();const actions=document.getElementById('btn-publish')?.parentElement;if(actions){actions.classList.add('coach-planning-actions');actions.append(host);}else{const history=document.getElementById('week-history-mini');if(history)history.before(host);else document.querySelector('main').append(host);}
    if(plannerOwner!==root.firebase.auth().currentUser?.uid)el('p',root.PACTeamStaff.t('hint'),host);
    if(scope()){
      const summary=el('details',null,host),heading=el('summary',t('members'),summary);
      try{const ids=new Set(await memberIds(scope()));heading.textContent=`${t('members')} (${ids.size})`;
        const rows=await clients(plannerOwner);for(const row of rows.filter(r=>ids.has(r.id)))el('p',memberName(row),summary);
        if(!ids.size)el('p',t('empty'),summary);
      }catch(e){el('p',t('unavailable'),summary).setAttribute('role','alert');}
    }
    s.onchange=async()=>{s.disabled=true;try{if(beforeChange)await beforeChange();const u=new URL(root.location.href);s.value?u.searchParams.set('scope',s.value):u.searchParams.delete('scope');root.location.href=u.toString();}catch(e){s.disabled=false;s.value=scope();alert(t('error'));}};
    document.querySelectorAll('a[href*="coach-week-editor.html"],a[href*="coach-date-plan.html"]').forEach(a=>{const u=new URL(a.href);if(scope())u.searchParams.set('scope',scope());for(const k of ['asAdmin','coachId']){const v=new URLSearchParams(root.location.search).get(k);if(v)u.searchParams.set(k,v);}a.href=u.toString();});
  }
  // Stay below the server-enforced seven-day cap despite small client clock skew.
  async function invitation(coach,id,type) {
    const ref=db().collection('coach_scope_invites').doc();await ref.set({ownerCoachId:coach,scopeId:id,...(type==='staff'?{type}:{}),expiresAt:root.firebase.firestore.Timestamp.fromMillis(Date.now()+7*86400000-5*60*1000)});
    // Invitations must be reachable by athletes even when created on localhost.
    return new URL(`coach-join.html?invite=${encodeURIComponent(ref.id)}&lang=${encodeURIComponent(language())}`,'https://kingart888.github.io/ProAthleteCare-1/gps-iphone-v14/pages/').toString();
  }
  async function mountInviteOptions(host,coach) {
    const copy=host.querySelector('#coach-copy-invite');if(copy)host.append(copy);
    host.querySelector('[data-invite-options]')?.remove();
    const area=el('div',null);area.dataset.inviteOptions='';host.append(area);
    const labelNode=el('label',t('inviteTarget')+' ',area), select=el('select',null,labelNode);
    select.dataset.inviteTarget='';select.setAttribute('aria-label',t('inviteTarget'));option(select,'',t('noScope'));
    if(copy)area.append(copy);
    try {const list=await scopes(coach);list.forEach(s=>option(select,s.id,label(s)));}
    catch(e){const status=el('p',t('unavailable'),area);status.setAttribute('role','alert');button(t('retry'),area,()=>mountInviteOptions(host,coach));}
    button(t('title'),area,()=>{host.removeAttribute('open');const panel=document.getElementById('coach-scopes-panel');if(panel){panel.open=true;panel.scrollIntoView({behavior:'smooth',block:'start'});}});
  }
  async function mountDashboard(coach) {
    document.getElementById('coach-scopes-panel')?.remove();
    const host=el('details',null);host.id='coach-scopes-panel';host.className='ud-card';el('summary',t('title'),host);const context=document.getElementById('coach-context');if(context)context.after(host);else document.querySelector('main').prepend(host);
    async function render(selected=''){host.querySelector('summary').textContent=t('title');while(host.children.length>1)host.lastChild.remove();
      let list,rows;try{list=await scopes(coach);rows=await clients(coach);}catch(e){const status=el('p',t('unavailable'),host);status.setAttribute('role','alert');button(t('retry'),host,render);return;}
      el('p',t('setup'),host).className='scope-help';
      const form=el('form',null,host);form.className='scope-create';
      const name=el('input',null,form);name.placeholder=t('example');name.maxLength=100;name.required=true;name.setAttribute('aria-label',t('name'));
      const kind=el('select',null,form);kind.setAttribute('aria-label',t('team')+' / '+t('group'));option(kind,'group',t('group'));option(kind,'team',t('team'));
      const parent=el('select',null,form);parent.setAttribute('aria-label',t('team'));option(parent,'',t('noScope'));list.filter(s=>s.kind==='team'&&s.ownerCoachId===coach).forEach(s=>option(parent,s.id,label(s)));
      parent.hidden=true;kind.onchange=()=>{parent.hidden=kind.value!=='group';};
      const selectedScope=list.find(s=>s.id===selected);
      parent.value=selectedScope?.kind==='team'?selectedScope.id:(selectedScope?.teamId||'');
      kind.onchange();const create=button(t('create'),form,async()=>{if(!name.value.trim()||!form.reportValidity()){name.focus();return;}const ref=await db().collection('coach_scopes').add({ownerCoachId:coach,kind:kind.value,name:name.value.trim(),teamId:kind.value==='group'?parent.value:''});await render(ref.id);const inviteHost=document.querySelector('.coach-invite');if(inviteHost)await mountInviteOptions(inviteHost,coach);});create.classList.add('scope-primary');form.onsubmit=e=>{e.preventDefault();create.click();};
      const labelNode=el('label',t('choose'),host);labelNode.className='scope-choice';
      const choose=el('select',null,labelNode);choose.id='coach-invite-scope';choose.setAttribute('aria-label',t('title'));option(choose,'',t('choose'));list.forEach(s=>option(choose,s.id,label(s)));choose.value=selected;
      const actions=el('div',null,host);actions.className='scope-actions';
      const plan=el('a',t('openPlan'),actions);plan.className='ud-btn scope-primary';
      const output=el('div',null,host);output.className='scope-link';output.hidden=true;
      const linkInput=el('input',null,output);linkInput.readOnly=true;linkInput.setAttribute('aria-label',t('invite'));linkInput.onclick=()=>linkInput.select();
      el('p',t('inviteHint'),output).className='scope-help';
      const status=el('p',null,output);status.setAttribute('role','status');
      const invite=button(t('copy'),actions,async()=>{const id=choose.value;if(!id)return;const link=await invitation(coach,id);if(choose.value!==id)return;output.hidden=false;linkInput.value=link;try{await root.navigator.clipboard.writeText(link);status.textContent=t('copied');}catch(e){linkInput.focus();linkInput.select();status.textContent=t('copy');}});
      const members=el('div',null,host);members.className='scope-members';
      choose.onchange=async()=>{members.replaceChildren();output.hidden=true;actions.hidden=!choose.value;if(!choose.value)return;const id=choose.value;const chosen=list.find(s=>s.id===id);
        const owned=chosen.ownerCoachId===coach;
        plan.href=`coach-week-editor.html?scope=${encodeURIComponent(id)}`;invite.hidden=!owned;
        if(!owned){el('p',root.PACTeamStaff.t('hint'),members);if(chosen.kind==='team'){for(const child of list.filter(s=>s.teamId===id))button(child.name,members,()=>render(child.id));}else if(chosen.teamId){const team=list.find(s=>s.id===chosen.teamId);if(team)button(label(team),members,()=>render(team.id));}return;}
        if(chosen?.kind==='team'){
          el('h3',t('subgroups'),members);
          for(const child of list.filter(s=>s.teamId===id))button(child.name,members,()=>render(child.id));
          const unattached=list.filter(s=>s.kind==='group'&&!s.teamId);
          if(unattached.length){const target=el('select',null,members);target.setAttribute('aria-label',t('attach'));unattached.forEach(g=>option(target,g.id,g.name));button(t('attach'),members,async()=>{
            const groupId=target.value;for(const uid of await memberIds(groupId))await db().collection('coach_scopes').doc(id).collection('members').doc(uid).set({userId:uid});
            await db().collection('coach_scopes').doc(groupId).update({teamId:id});await render(id);
          });}
          parent.value=id;
          if(root.PACTeamStaff)await root.PACTeamStaff.mount(members,chosen,()=>render(id));
        }else if(chosen?.teamId){const team=list.find(s=>s.id===chosen.teamId);if(team)button(label(team),members,()=>render(team.id));parent.value=chosen.teamId;}
        plan.href=`coach-week-editor.html?scope=${encodeURIComponent(id)}`;invite.disabled=true;let ids;try{ids=new Set(await memberIds(id));}catch(e){el('p',t('unavailable'),members).setAttribute('role','alert');return;}finally{invite.disabled=false;}if(choose.value!==id)return;
        el('h3',`${t('members')} (${ids.size})`,members);
        const roster=el('div',null,members);roster.className='scope-roster';if(!ids.size)el('p',t('empty'),roster);
        const add=el('details',null,members);add.className='scope-add-members';el('summary',t('addMembers'),add);
        const search=el('input',null,add);search.type='search';search.placeholder=t('findMember');search.setAttribute('aria-label',t('findMember'));
        const candidates=el('div',null,add);candidates.className='scope-candidates';
        rows.slice().sort((a,b)=>memberName(a).localeCompare(memberName(b))).forEach(r=>{
          const current=ids.has(r.id),line=el('div',null,current?roster:candidates);line.className='scope-member-row';line.dataset.search=[memberName(r),r.email].join(' ').toLowerCase();
          const l=el('label',null,line),c=el('input',null,l);c.type='checkbox';c.dataset.scopeMember='';c.value=r.id;c.checked=current;
          const identity=el('span',null,l);el('strong',memberName(r),identity);if(memberName(r)===t('unnamed'))el('small',r.email||r.id,identity);
          c.onchange=()=>line.classList.toggle('is-removing',current&&!c.checked);
          if(current){const actions=el('div',null,line);actions.className='scope-member-actions';const link=el('a','↗',actions);link.className='ud-btn';link.title=t('memberPlan');link.setAttribute('aria-label',t('memberPlan')+' · '+memberName(r));const url=new URL('weekly-individual.html',location.href);url.searchParams.set('userId',r.id);url.searchParams.set('fromCoach','1');for(const key of ['asAdmin','coachId']){const value=new URLSearchParams(location.search).get(key);if(value)url.searchParams.set(key,value);}link.href=url.toString();const remove=button('×',actions,()=>{c.checked=!c.checked;c.onchange();});remove.title=t('removeMember');remove.setAttribute('aria-label',t('removeMember')+' · '+memberName(r));}
        });
        search.oninput=()=>{const q=search.value.trim().toLowerCase();candidates.querySelectorAll('.scope-member-row').forEach(line=>line.hidden=!line.dataset.search.includes(q));};
        button(t('save'),members,async()=>{for(const c of members.querySelectorAll('[data-scope-member]')){const ref=db().collection('coach_scopes').doc(id).collection('members').doc(c.value);if(c.checked){if(!ids.has(c.value))await ref.set({userId:c.value});const group=list.find(s=>s.id===id);if(group.teamId)await db().collection('coach_scopes').doc(group.teamId).collection('members').doc(c.value).set({userId:c.value});}if(!c.checked&&ids.has(c.value)){for(const group of list.filter(s=>s.teamId===id))await db().collection('coach_scopes').doc(group.id).collection('members').doc(c.value).delete();await ref.delete();}}await deliverPublishedToMembers(coach,Array.from(members.querySelectorAll('[data-scope-member]:checked')).map(c=>c.value),[id,chosen.teamId]);await choose.onchange();});
      };
      await choose.onchange();
      const pending=await db().collection('coach_join_requests').where('ownerCoachId','==',coach).get();
      for(const r of pending.docs){const p=r.data();const group=list.find(s=>s.id===p.scopeId);const line=el('p',(p.displayName||r.id)+(group?' · '+group.name:''),host);line.className='scope-request';button(t('approve'),line,async()=>{
        await db().runTransaction(async tx=>{const ref=db().collection('users').doc(r.id),u=await tx.get(ref);if(!u.exists||(u.data().coachId&&u.data().coachId!==coach))throw Error('ALREADY_ASSIGNED');tx.update(ref,{coachId:coach});});
        if(p.scopeId){await db().collection('coach_scopes').doc(p.scopeId).collection('members').doc(r.id).set({userId:r.id});const group=list.find(s=>s.id===p.scopeId);if(group?.teamId)await db().collection('coach_scopes').doc(group.teamId).collection('members').doc(r.id).set({userId:r.id});}
        if(p.scopeId)await deliverPublishedToMembers(coach,[r.id],[p.scopeId,group?.teamId]);
        await r.ref.delete();await render();
      });}
    }await render();
    root.addEventListener('pac:lang-changed',()=>{if(host.isConnected)render(host.querySelector('#coach-invite-scope')?.value || '').catch(console.error);});
  }
  async function join() {
    const host=document.getElementById('join-content') || document.querySelector('main');
    const context=root.PACInviteContext;
    document.documentElement.lang=language();
    function link(text,url){const a=el('a',text,host);a.className='ud-btn';a.href=url;return a;}
    let generation=0;
    async function render(user){const current=++generation;host.replaceChildren();el('h1',t('invite'),host);
      if(!context?.token()){el('p',t('expired'),host);return;}
      if(!user){el('p',t('joinIntro'),host);link(t('signIn'),context.url('regist.html'));return;}
      const status=el('p',t('loading'),host);status.setAttribute('role','status');
      try{
        const profile=await db().collection('users').doc(user.uid).get();if(current!==generation)return;
        const data=profile.exists?profile.data():{};
        const token=context.token(),inv=await db().collection('coach_scope_invites').doc(token).get();if(current!==generation)return;
        if(!inv.exists){status.textContent=t('expired');return;}const d=inv.data();
        if(d.type==='staff'){await root.PACTeamStaff.join(host,user,data,d,token,()=>render(root.firebase.auth().currentUser));return;}
        if(data.role&&data.role!=='athlete'){status.textContent=t('wrongAccount');button(t('switchAccount'),host,async()=>{await root.firebase.auth().signOut();root.location.href=context.url('regist.html');});return;}
        if(!user.emailVerified||!data.setupComplete){status.textContent=t('joinIntro');link(t('finishProfile'),context.url('regist.html'));return;}
        if(d.scopeId){const membership=await db().collection('coach_scopes').doc(d.scopeId).collection('members').doc(user.uid).get();if(current!==generation)return;
          if(membership.exists&&data.coachId===d.ownerCoachId){status.textContent=t('joined');context.clear();link(t('myPlan'),context.url('weekly-individual.html'));return;}}
        const pending=await db().collection('coach_join_requests').doc(user.uid).get();if(current!==generation)return;
        if(pending.exists&&pending.data().inviteId===token){status.textContent=t('pending');button(t('retry'),host,()=>render(root.firebase.auth().currentUser));return;}
        status.textContent=t('joinIntro');button(t('request'),host,async()=>{
          await db().collection('coach_join_requests').doc(user.uid).set({ownerCoachId:d.ownerCoachId,scopeId:d.scopeId,inviteId:token,displayName:user.displayName||user.email||user.uid});
          await render(root.firebase.auth().currentUser);
        });
      }catch(e){if(current!==generation)return;console.error(e);status.textContent=String(e.code||'').includes('permission-denied')?t('expired'):t('error');button(t('retry'),host,()=>render(root.firebase.auth().currentUser));}
    }
    root.firebase.auth().onAuthStateChanged(render);
  }

  const api={appendNewExercises,resolvedOwner,t,language,scope,docId,storageKey,meta,scopes,recipients,deliver,deliverPublishedToMembers,publish,mountPlanner,mountDashboard,mountInviteOptions,invitation,join};
  root.PACCoachScopes=api;if(typeof module==='object')module.exports=api;
})(typeof window==='object'?window:globalThis);
