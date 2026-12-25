/* Direct Google Drive backups for local-first PWAs.
 * OAuth access tokens live only in memory. Google Drive scope is drive.file.
 * No server, client secret, telemetry, automatic transmission, or cloud deletion.
 */
'use strict';
window.CloudBackup=(()=>{
 const SCOPE='https://www.googleapis.com/auth/drive.file';
 const GIS='https://accounts.google.com/gsi/client';
 const API='https://www.googleapis.com/drive/v3';
 const UPLOAD='https://www.googleapis.com/upload/drive/v3/files';
 const KEY='local-apps-google-drive-client-id-v1';
 const MAX=512*1024*1024;
 const clientPattern=/^[a-zA-Z0-9._-]+\.apps\.googleusercontent\.com$/;
 const get=(k,f='')=>{try{return localStorage.getItem(k)??f}catch{return f}};
 const set=(k,v)=>{localStorage.setItem(k,String(v));};
 const remove=k=>{try{localStorage.removeItem(k)}catch{}};
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const dformat=ms=>{let d=new Date(ms);return Number.isFinite(d.getTime())?d.toLocaleString('fi-FI',{dateStyle:'short',timeStyle:'short'}):'–'};
 const sizeFmt=n=>n>=1048576?(n/1048576).toLocaleString('fi-FI',{maximumFractionDigits:1})+' Mt':Math.max(1,Math.round(n/1024))+' kt';
 const filename=(label,ext,now=new Date())=>label+'-varmuuskopio-'+now.toISOString().slice(0,19).replace('T','_').replaceAll(':','-')+'Z.'+ext;
 const quoteQ=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
 let gisPromise=null;
 function loadGIS(){
  if(window.google?.accounts?.oauth2)return Promise.resolve();
  if(gisPromise)return gisPromise;
  gisPromise=new Promise((resolve,reject)=>{
   let s=document.createElement('script'),timer=setTimeout(()=>fail(),20000);
   function fail(){clearTimeout(timer);s.remove();gisPromise=null;reject(Error('Google-kirjautumista ei voitu ladata. Tarkista internetyhteys ja kokeile uudelleen Chromessa.'))}
   s.src=GIS;s.async=true;s.onload=()=>{clearTimeout(timer);if(window.google?.accounts?.oauth2)resolve();else fail()};s.onerror=fail;document.head.appendChild(s);
  });
  return gisPromise;
 }
 function params(o){return new URLSearchParams(o).toString()}
 function errorMessage(status){return status===401?'Google-yhteys vanheni. Yhdistä uudelleen.':status===403?'Google Drive ei hyväksynyt pyyntöä. Tarkista Drive API, käyttöoikeudet ja tallennustila.':status===429?'Google Driven pyyntöraja tuli vastaan. Yritä myöhemmin.':status>=500?'Google Drive on hetkellisesti poissa käytöstä. Yritä uudelleen.':'Google Drive -pyyntö epäonnistui (HTTP '+status+').'}
 function node(tag,text,cls){let n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n}
 function button(text,click,cls='',disabled=false){const n=node('button',text,cls);n.type='button';n.disabled=disabled;n.addEventListener('click',click);return n}
 function create(options){
  const {appId,label,ext,mime,createBackup,restoreBackup,openSettings,hasData=()=>true}=options;
  assert(/^[a-z0-9-]+$/.test(appId),'Invalid app identifier');
  const prefix='cloud-backup-v1:'+appId+':',local=(k,f='')=>get(prefix+k,f),write=(k,v)=>set(prefix+k,v);
  let token='',expires=0,account='',connectedClient='',files=[],busy=false,ready=!!window.google?.accounts?.oauth2,loading=false,
   message='',error=false,listed=false,panel=null,reminder=null;
  const client=()=>get(KEY);
  function config(){return clientPattern.test(client())}
  const connected=()=>!!token&&expires>Date.now()+30000&&connectedClient===client();
  function clear(){token='';expires=0;account='';connectedClient='';files=[];listed=false}
  function status(msg,err=false){message=msg;error=err;refresh()}
  function reminderDays(){let n=Number(local('days','7'));return [0,1,3,7,14,30].includes(n)?n:7}
  function isDue(){const days=reminderDays();if(!days||!hasData())return false;const last=Number(local('last','0')),snoozed=Number(local('snooze','0'));return Date.now()>=snoozed&&(!last||Date.now()-last>=days*86400000)}
  function showReminder(){
   reminder=document.getElementById('cloud-backup-reminder');
   if(!reminder)return;
   reminder.replaceChildren();reminder.hidden=!isDue();if(reminder.hidden)return;
   reminder.className='cb-reminder';
   let text=node('div');text.append(node('strong','☁ Varmuuskopio kannattaa tehdä'),node('p',Number(local('last','0'))?'Edellisestä Drive-kopiosta on kulunut vähintään '+reminderDays()+' päivää.':'Tämän laitteen Drive-varmuuskopiota ei ole vielä vahvistettu.'));
   const row=node('div',null,'cb-actions');row.append(button('Varmuuskopiointi',()=>openSettings(),'cb-primary'),button('Huomenna',()=>{try{write('snooze',Date.now()+86400000)}catch{}showReminder()},'cb-secondary'));
   reminder.append(text,row);
  }
  async function prepare(){
   if(ready||loading||!config())return;
   loading=true;refresh();
   try{await loadGIS();ready=true}
   catch(e){message=e.message;error=true}
   finally{loading=false;refresh()}
  }
  function auth(){
   if(busy)return;
   if(!navigator.onLine){status('Yhdistä internetiin ja kokeile uudelleen.',true);return}
   if(!config()){status('Tallenna ensin Google OAuth -asiakastunnus.',true);return}
   if(!ready||!window.google?.accounts?.oauth2){prepare();return}
   clear();busy=true;message='Odotetaan Google-kirjautumista…';error=false;refresh();
   const id=client();
   let done=false;
   const timeout=setTimeout(()=>finishError('Kirjautuminen aikakatkaistiin. Yritä uudelleen Chromessa.'),120000);
   function finishError(m){if(done)return;done=true;clearTimeout(timeout);clear();busy=false;status(m,true)}
   try{
    const tc=google.accounts.oauth2.initTokenClient({client_id:id,scope:SCOPE,include_granted_scopes:false,
     callback:async response=>{
      if(done)return;
      if(response.error||!response.access_token){finishError('Google-kirjautuminen ei onnistunut. Tarkista OAuth-tunnus ja testikäyttäjä.');return}
      if(id!==client()){finishError('Asiakastunnus vaihtui. Yhdistä uudelleen.');return}
      done=true;clearTimeout(timeout);token=response.access_token;expires=Date.now()+Number(response.expires_in||3600)*1000;connectedClient=id;
      try{const a=await json(API+'/about?'+params({fields:'user(displayName,emailAddress)'}));account=a.user?.emailAddress||a.user?.displayName||'Google-tili';
       message='Yhdistetty: '+account;error=false;
       try{await listFiles()}catch(e){message=e.message;error=true}
      }catch(e){clear();message=e.message;error=true}
      finally{busy=false;refresh()}
     },
     error_callback:()=>finishError('Google-kirjautumisikkunaa ei voitu avata tai se suljettiin. Kokeile tavallisessa Chromen välilehdessä.')
    });
    tc.requestAccessToken({prompt:'select_account'});
   }catch(e){finishError('Google-kirjautumisen käynnistäminen epäonnistui. Tarkista OAuth-asetukset.')}
  }
  async function req(url,init={}){
   assert(connected(),'Yhdistä Google Drive ensin.');
   const parsed=new URL(url);
   assert(parsed.origin==='https://www.googleapis.com'&&(parsed.pathname.startsWith('/drive/v3/')||parsed.pathname.startsWith('/upload/drive/v3/')),'Tuntematon Google Drive -osoite.');
   let res;
   try{res=await fetch(url,{...init,headers:{...(init.headers||{}),Authorization:'Bearer '+token},cache:'no-store',redirect:'error',credentials:'omit'})}
   catch(e){throw Error('Yhteys Google Driveen katkesi. Kopiota ei ole vahvistettu. Yritä uudelleen.')}
   if(!res.ok){if(res.status===401)clear();throw Error(errorMessage(res.status))}
   return res
  }
  async function json(url,init){return (await req(url,init)).json()}
  const marker=(role)=>"appProperties has { key='backupApp' and value='"+quoteQ(appId)+"' } and appProperties has { key='backupRole' and value='"+role+"' }";
  async function search(q,fields,orderBy='createdTime desc'){
   let all=[],next='',seen=new Set();
   do{assert(!seen.has(next),'Google Drive palautti virheellisen sivutusavaimen.');seen.add(next);
    let response=await json(API+'/files?'+params({q,fields:'nextPageToken,files('+fields+')',pageSize:'100',orderBy,spaces:'drive',...(next?{pageToken:next}:{})}));
    assert(Array.isArray(response.files),'Google Drive palautti virheellisen tiedostolistan.');
    all.push(...response.files);next=response.nextPageToken||'';
    assert(all.length<=10000,'Liian monta varmuuskopiota. Hae vanhemmat Google Drivesta.');
   }while(next);
   return all;
  }
  async function folder(){
   const found=await search("trashed=false and mimeType='application/vnd.google-apps.folder' and "+marker('folder'),'id,name','createdTime asc');
   if(found.length)return found[0].id;
   const f=await json(API+'/files?'+params({fields:'id,name'}),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:label+' – varmuuskopiot',mimeType:'application/vnd.google-apps.folder',appProperties:{backupApp:appId,backupRole:'folder'}})});
   assert(f.id,'Google Drive ei palauttanut kansion tunnusta.');return f.id;
  }
  async function listFiles(){
   files=await search('trashed=false and '+marker('file'),'id,name,size,createdTime,mimeType,appProperties','createdTime desc');
   files=files.filter(f=>typeof f.id==='string'&&typeof f.name==='string'&&f.name.toLowerCase().endsWith('.'+ext)&&Number(f.size)>0&&f.appProperties?.backupApp===appId&&f.appProperties?.backupRole==='file');
   listed=true;return files
  }
  async function upload(blob,name){
   assert(blob instanceof Blob&&blob.size>0&&blob.size<=MAX,'Varmuuskopio on tyhjä tai ylittää 512 Mt.');
   const parent=await folder();
   const meta={name,mimeType:mime,parents:[parent],appProperties:{backupApp:appId,backupRole:'file'}};
   const fields='id,name,size,createdTime,appProperties';
   const session=await req(UPLOAD+'?'+params({uploadType:'resumable',fields}),{method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':mime,'X-Upload-Content-Length':String(blob.size)},body:JSON.stringify(meta)});
   const loc=session.headers.get('Location');
   let f;
   if(!loc){
    // No bytes were sent to the empty resumable session. Use multipart as a fallback.
    const delim='cloudbackup_'+crypto.randomUUID().replaceAll('-','');
    const body=new Blob(['--'+delim+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+delim+'\r\nContent-Type: '+mime+'\r\n\r\n',blob,'\r\n--'+delim+'--\r\n'],{type:'multipart/related; boundary='+delim});
    f=await json(UPLOAD+'?'+params({uploadType:'multipart',fields}),{method:'POST',headers:{'Content-Type':body.type},body});
   }else{
    f=await json(loc,{method:'PUT',headers:{'Content-Type':mime},body:blob});
   }
   assert(f.id&&f.name===name&&Number(f.size)===blob.size,'Google Drive ei vahvistanut kopion nimeä ja kokoa. Tarkista Drive ennen luottamista kopioon.');
   return f;
  }
  async function perform(fn){
   if(busy)return;
   busy=true;error=false;refresh();
   try{await fn()}catch(e){message=e?.message||'Toiminto epäonnistui.';error=true;}
   finally{busy=false;refresh()}
  }
  async function saveCloud(){
   if(!connected()){status('Yhdistä Google Drive ensin.',true);return}
   await perform(async()=>{
    status('Muodostetaan koko varmuuskopio…');
    const blob=await createBackup();
    const name=filename(label,ext);
    status('Tallennetaan Driveen · '+sizeFmt(blob.size)+'…');
    const f=await upload(blob,name);
    // Mark confirmed only after Drive acknowledged the actual complete file size.
    try{write('last',Date.now());write('lastName',f.name);write('lastAccount',account);remove(prefix+'snooze')}
    catch{message='Drive vahvisti kopion: '+f.name+' · Paikallista muistutustietoa ei voitu tallentaa.';return}
    message='✓ Drive vahvisti tallennuksen: '+f.name;error=false;
    files=[f,...files.filter(x=>x.id!==f.id)];listed=true;
   });
  }
  async function restoreCloud(id){
   if(!connected()){status('Yhdistä Google Drive ensin.',true);return}
   const item=files.find(f=>f.id===id);if(!item){status('Valitse ensin varmuuskopio Drive-listalta.',true);return}
   await perform(async()=>{
    assert(Number(item.size)>0&&Number(item.size)<=MAX,'Varmuuskopio on liian suuri.');
    status('Ladataan pilvivarmuuskopiota…');
    const res=await req(API+'/files/'+encodeURIComponent(id)+'?alt=media');
    const blob=await res.blob();assert(blob.size===Number(item.size),'Ladatun kopion koko ei täsmää.');
    // App-specific restore validates and asks permission before replacing current data.
    const file=new File([blob],item.name,{type:mime});
    const result=await restoreBackup(file);
    message=result===true?'Varmuuskopio palautettu.':'Palautusta ei tehty tai se peruttiin.';error=false;
   });
  }
  function renderPanel(){
   panel=document.getElementById('cloud-backup-panel');if(!panel)return;
   panel.replaceChildren();panel.className='cb-panel';
   panel.append(node('h2','Google Drive -varmuuskopiot'));
   const stamp=Number(local('last','0')),info=node('div',null,'cb-info');
   info.append(node('small','Viimeisin tällä laitteella vahvistettu pilvikopio'),node('strong',stamp?dformat(stamp):'Ei vielä varmuuskopiota'));
   if(stamp){info.append(node('p',local('lastName','')+(local('lastAccount','')?' · '+local('lastAccount',''):''),'cb-small'))}
   else info.append(node('p','Puhelimen tiedot eivät ole turvassa pelkällä paikallisella varmuuskopiolla.','cb-small'));
   panel.append(info);
   if(!config()||!connected()){
    const details=node('details');details.open=!config();details.append(node('summary','Google Drive -yhteyden asetukset'));
    const lab=node('label','OAuth-asiakastunnus');const inp=node('input');inp.type='text';inp.autocomplete='off';inp.spellcheck=false;inp.placeholder='…apps.googleusercontent.com';inp.value=client();lab.append(inp);
    const saveBtn=button('Tallenna tunnus',()=>{let id=inp.value.trim();if(!clientPattern.test(id)){status('Anna Google Cloudin Web application Client ID, ei client secret.',true);return}try{if(id!==client()){clear();for(const k of ['last','lastName','lastAccount','snooze'])remove(prefix+k)}set(KEY,id);message='Tunnus tallennettu. Yhdistä Google Drive.';error=false;refresh();prepare()}catch{status('Tunnusta ei voitu tallentaa selaimeen.',true)}},'cb-secondary',busy);
    let guide=node('a','Käyttöönotto-ohje');guide.href='./drive-ohje.html';guide.target='_blank';guide.rel='noopener';
    details.append(lab,saveBtn,node('p','Tarvitaan oma Google OAuth Client ID. Älä syötä salasanaa tai client secret -arvoa. Sama tunnus käy molempiin sovelluksiin.'),guide);
    panel.append(details);
   }
   const access=node('div',null,'cb-actions');
   if(connected()){
    panel.append(node('p','Google-tili: '+account,'cb-small'));
    access.append(button('☁ Tallenna Google Driveen',saveCloud,'cb-primary',busy),button('Katkaise yhteys',()=>{clear();status('Yhteys katkaistu. Drive-tiedostot säilyvät.')},'cb-secondary',busy));
   }else{
    access.append(button(loading?'Ladataan Google-yhteyttä…':ready?'Yhdistä Google Drive':'Valmistele Google-yhteys',auth,'cb-primary',busy||loading||!config()));
   }
   panel.append(access);
   if(connected()){
    const list=node('div',null,'cb-files');list.append(node('h3','Palauta Google Drivesta'));
    const refreshButton=button('↻ Päivitä varmuuskopiolista',()=>perform(async()=>{status('Haetaan varmuuskopioita…');await listFiles();message='Varmuuskopiot päivitetty.'}),'cb-secondary',busy);
    list.append(refreshButton);
    if(files.length){
     const sel=node('select');sel.setAttribute('aria-label','Valitse varmuuskopio');
     for(const f of files){let o=node('option',dformat(f.createdTime)+' · '+sizeFmt(Number(f.size))+' · '+f.name);o.value=f.id;sel.append(o)}sel.disabled=busy;
     list.append(sel,button('↓ Palauta valittu varmuuskopio',()=>restoreCloud(sel.value),'cb-secondary',busy));
     list.append(node('p','Palautus korvaa paikalliset tiedot vasta erillisen vahvistuksen jälkeen.','cb-small'));
    }else if(listed)list.append(node('p','Tällä Google-tilillä ei löytynyt sovelluksen pilvikopioita.','cb-small'));
    panel.append(list);
   }
   if(message){const m=node('p',message,'cb-status'+(error?' cb-error':''));m.setAttribute('role','status');panel.append(m)}
   const reminderLab=node('label','Muistutus sovelluksen avatessa');const interval=node('select');
   for(const n of [0,1,3,7,14,30]){const opt=node('option',n===0?'Pois käytöstä':n===1?'Päivittäin':n+' päivän välein');opt.value=String(n);interval.append(opt)}
   interval.value=String(reminderDays());interval.onchange=()=>{try{write('days',interval.value);remove(prefix+'snooze');showReminder()}catch{status('Muistutusasetusta ei voitu tallentaa.',true)}};
   reminderLab.append(interval);panel.append(reminderLab,node('p','Driveen viedään koko päivätty varmuuskopio vain painikkeella. Vanhoja kopioita ei poisteta automaattisesti. Pilvikopiot eivät synkronoi puhelinten välillä.','cb-small'));
  }
  function refresh(){renderPanel();showReminder()}
  function mount(){refresh();if(panel&&config()&&!ready&&!loading&&!error)prepare()}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(!connected()&&token){clear();message='Google-yhteys vanheni. Yhdistä uudelleen.';error=false;refresh()}else showReminder()}});
  return {mount,isDue};
 }
 return {create};
})();
