
'use strict'
let installEvent=null
let installing=false
const sessionFlag='pediu-install-invited'
const installedFlag='pediu-app-installed'
const standalone=matchMedia('(display-mode: standalone)')
const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
let appInstalled=standalone.matches||navigator.standalone===true
let invited=false
try{
    invited=sessionStorage.getItem(sessionFlag)==='yes'
    appInstalled||=localStorage.getItem(installedFlag)==='yes'
}catch{}
function showInstall(){
    if(appInstalled||modal)return
    invited=true
    try{sessionStorage.setItem(sessionFlag,'yes')}catch{}
    openModal('install','Instalar o Pediu!',`<section class="install-info">
    <img src="./icons/icon-192.png" alt="" width="68" height="68">
    <p>Abra pelo ícone do app e consulte o cardápio mesmo sem internet.</p>
    <div id="install-guide" hidden></div>
    ${btn('installNow',icon('download')+'Instalar','primary')}
    ${btn('close','Agora não','install-later')}</section>`)
    if(ios)showGuide()
}
function showGuide(){
    const guide=$('install-guide')
    if(!guide)return
    guide.hidden=false
    guide.innerHTML=ios
        ?'No Safari, toque em <b>Compartilhar</b>, escolha <b>Adicionar à Tela de Início</b> e confirme em <b>Adicionar</b>.'
        :/Android/.test(navigator.userAgent)
            ?'No Chrome, abra o menu <b>⋮</b> e selecione <b>Adicionar à tela inicial</b> ou <b>Instalar aplicativo</b>.'
            :/Safari/.test(navigator.userAgent)&&!/Chrome|Chromium/.test(navigator.userAgent)
                ?'No Safari, abra <b>Arquivo</b> e selecione <b>Adicionar ao Dock</b>.'
                :'No Chrome ou Edge, procure <b>Instalar</b> na barra de endereço ou no menu do navegador. Se a opção não aparecer, continue pelo site.'
    sheet.querySelector('[data-do="installNow"]').hidden=!installEvent
    sheet.querySelector('.install-later').textContent='Continuar no site'
}
function installed(){
    appInstalled=true
    try{localStorage.setItem(installedFlag,'yes')}catch{}
    if(modal==='install')closeModal()
    main.querySelector('[data-do="showInstall"]')?.remove()
}
async function requestInstall(){
    if(installing||modal!=='install')return
    const invite=installEvent
    if(!invite&&typeof navigator.install!=='function'){showGuide();return}
    installing=true
    try{
        if(invite){
            installEvent=null
            await invite.prompt()
            await invite.userChoice
            if(modal==='install')closeModal()
        }else{
            await navigator.install()
            installed()
        }
    }catch(err){
        if(err.name==='AbortError'&&modal==='install')closeModal()
        else if(modal==='install')showGuide()
    }finally{installing=false}
}
window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault()
    if(standalone.matches||navigator.standalone)return
    installEvent=event
    appInstalled=false
    try{localStorage.removeItem(installedFlag)}catch{}
    if(document.readyState==='loading')return
    if(modal==='install'){
        sheet.querySelector('[data-do="installNow"]').hidden=false
        $('install-guide').hidden=true
        sheet.querySelector('.install-later').textContent='Agora não'
    }else if(!invited&&!modal)showInstall()
})
window.addEventListener('appinstalled',installed)
standalone.addEventListener('change',e=>{if(e.matches)installed()})
window.addEventListener('DOMContentLoaded',()=>{
    if(!isSecureContext||location.protocol==='file:')return
    if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>flash('Não foi possível preparar o acesso offline.'))
    if(!invited&&!appInstalled&&window.self===window.top&&!modal)showInstall()
})

