/* Team assistants prepare shared drafts; the owner retains publication and membership control. */
(function (root) {
  'use strict';
  const words = {
    staff:['Team staff','Персонал команди','Teampersonal','Персонал команды','Personal del equipo','Equipe técnica'],
    invite:['Invite assistant coach','Запросити тренера-помічника','Assistenztrainer einladen','Пригласить тренера-помощника','Invitar entrenador asistente','Convidar treinador assistente'],
    hint:['A verified coach account is required. Assistants prepare team and group drafts; only the owner publishes and manages members.','Потрібен підтверджений акаунт тренера. Помічник готує плани команди та груп; публікує й керує учасниками лише власник.','Ein bestätigtes Trainerkonto ist erforderlich. Assistenten bearbeiten Team- und Gruppenentwürfe; nur der Eigentümer veröffentlicht und verwaltet Mitglieder.','Нужен подтверждённый аккаунт тренера. Помощник готовит планы команды и групп; публикует и управляет участниками только владелец.','Se requiere una cuenta de entrenador verificada. Los asistentes preparan borradores; solo el propietario publica y gestiona miembros.','É necessária uma conta de treinador verificada. Assistentes preparam rascunhos; só o proprietário publica e gerencia membros.'],
    remove:['Remove access','Скасувати доступ','Zugriff entfernen','Отозвать доступ','Revocar acceso','Revogar acesso'],
    active:['Assistant coach','Тренер-помічник','Assistenztrainer','Тренер-помощник','Entrenador asistente','Treinador assistente'],
    open:['Open team dashboard','Відкрити кабінет команди','Teambereich öffnen','Открыть кабинет команды','Abrir panel del equipo','Abrir painel da equipe'],
    ownerOnly:['Only the team owner can publish this plan.','Лише власник команди може опублікувати цей план.','Nur der Teameigentümer kann diesen Plan veröffentlichen.','Только владелец команды может опубликовать этот план.','Solo el propietario puede publicar este plan.','Só o proprietário pode publicar este plano.']
  };
  const db=()=>root.firebase.firestore(), current=()=>root.firebase.auth().currentUser;
  const t=key=>words[key]?.[['en','uk','de','ru','es','pt'].indexOf(root.PACCoachScopes.language())]||root.PACCoachScopes.t(key);
  function el(tag,text,parent){const n=document.createElement(tag);n.textContent=text;parent.append(n);return n;}
  function button(text,parent,fn){const b=el('button',text,parent);b.type='button';b.className='ud-btn';b.onclick=async()=>{b.disabled=true;try{await fn();}catch(e){console.error(e);alert(t('error'));}finally{b.disabled=false;}};return b;}
  async function scopes(userId){
    const membership=await db().collection('coach_team_staff').where('userId','==',userId).get(), result=[];
    for(const entry of membership.docs.filter(d=>d.data().status==='active')){
      const teamId=entry.data().teamId, team=await db().collection('coach_scopes').doc(teamId).get();
      if(team.exists)result.push({id:team.id,...team.data()});
      const groups=await db().collection('coach_scopes').where('teamId','==',teamId).get();
      result.push(...groups.docs.map(d=>({id:d.id,...d.data()})));
    }
    return result;
  }
  async function mount(host,team,refresh){
    const section=el('section','',host);section.className='scope-staff';el('h3',t('staff'),section);el('p',t('hint'),section);
    button(t('invite'),section,async()=>{
      const url=await root.PACCoachScopes.invitation(team.ownerCoachId,team.id,'staff');
      let input=section.querySelector('input');if(!input){input=el('input','',section);input.readOnly=true;input.setAttribute('aria-label',t('invite'));}input.value=url;
      try{await root.navigator.clipboard.writeText(url);}catch{input.focus();input.select();}
    });
    const entries=await db().collection('coach_team_staff').where('teamId','==',team.id).where('ownerCoachId','==',team.ownerCoachId).get();
    for(const entry of entries.docs){const d=entry.data(),row=el('p',`${d.displayName} · ${t(d.status==='active'?'active':'pending')}`,section);
      if(d.status==='pending')button(t('approve'),row,async()=>{await entry.ref.update({status:'active'});await refresh();});
      button(t('remove'),row,async()=>{await entry.ref.delete();await refresh();});
    }
  }
  async function join(host,user,data,invite,token,refresh){
    host.replaceChildren();el('h1',t('staff'),host);el('p',t('hint'),host);
    const context=root.PACInviteContext;
    if(!user.emailVerified){const a=el('a',t('finishProfile'),host);a.href=context.url('regist.html');a.className='ud-btn';return;}
    if(data.role!=='coach'){button(t('switchAccount'),host,async()=>{await root.firebase.auth().signOut();root.location.href=context.url('regist.html');});return;}
    if(user.uid===invite.ownerCoachId){el('p',t('ownerOnly'),host);return;}
    const ref=db().collection('coach_team_staff').doc(`${invite.scopeId}_${user.uid}`), membership=await ref.get();
    if(membership.exists){
      if(membership.data().status==='active'){context.clear();const a=el('a',t('open'),host);a.href=context.url('coach-dashboard.html');a.className='ud-btn';}
      else {el('p',t('pending'),host);button(t('retry'),host,refresh);}return;
    }
    button(t('request'),host,async()=>{await ref.set({teamId:invite.scopeId,ownerCoachId:invite.ownerCoachId,userId:user.uid,inviteId:token,displayName:user.displayName||user.email||user.uid,role:'assistant',status:'pending'});await refresh();});
  }
  root.PACTeamStaff={t,scopes,mount,join};
})(window);
