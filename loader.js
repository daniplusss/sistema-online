(function(){
  const U="https://script.google.com/macros/s/AKfycby8tC6_6bzxYb5GWzyB6NJN5eRsFJtWNsf61XlHrLbeVN4N8dHh0Oj0OJQxVSh612vy/exec";
  const TKEY="cpTheme";
  const listeners=[];

  let tema="light";
  try{
    const saved=localStorage.getItem(TKEY);
    if(saved==="dark"||saved==="light")tema=saved;
  }catch(e){}

  const getPal=(m=tema)=>m==="dark"?{
    mode:"dark",
    boxBg:"rgba(22,26,38,0.82)",
    cardBg:"rgba(38,44,64,0.68)",
    cardActive:"rgba(59,130,246,0.28)",
    inpBg:"rgba(15,18,28,0.82)",
    txt:"#f8fafc",
    sub:"#cbd5e1",
    mut:"#94a3b8",
    bdr:"rgba(255,255,255,0.18)",
    line:"rgba(255,255,255,0.10)",
    bdrAct:"#60a5fa",
    acc:"rgba(59,130,246,0.90)",
    accTxt:"#ffffff",
    pillBg:"rgba(255,255,255,0.12)",
    danger:"#f87171",
    boxShadow:"0 20px 50px rgba(0,0,0,0.48),inset 0 1px 0 rgba(255,255,255,0.18)",
    cardShadow:"0 6px 18px rgba(0,0,0,0.25),inset 0 1px 0 rgba(255,255,255,0.10)"
  }:{
    mode:"light",
    boxBg:"rgba(248,250,255,0.78)",
    cardBg:"rgba(255,255,255,0.62)",
    cardActive:"rgba(219,234,254,0.90)",
    inpBg:"rgba(255,255,255,0.82)",
    txt:"#141824",
    sub:"#0f172a",
    mut:"#64748b",
    bdr:"rgba(255,255,255,0.85)",
    line:"rgba(15,23,42,0.08)",
    bdrAct:"#3b82f6",
    acc:"rgba(59,130,246,0.88)",
    accTxt:"#ffffff",
    pillBg:"rgba(255,255,255,0.75)",
    danger:"#dc2626",
    boxShadow:"0 20px 50px rgba(15,23,42,0.18),inset 0 1px 0 rgba(255,255,255,0.95)",
    cardShadow:"0 6px 18px rgba(15,23,42,0.05),inset 0 1px 0 rgba(255,255,255,0.88)"
  };

  const applyGlass=(el,p,rad="24px",isCard=false)=>{
    if(!el)return;
    el.style.background=isCard?p.cardBg:p.boxBg;
    el.style.color=p.txt;
    el.style.border="1px solid "+p.bdr;
    el.style.borderRadius=rad;
    el.style.boxShadow=isCard?p.cardShadow:p.boxShadow;
    el.style.webkitBackdropFilter=isCard?"blur(12px) saturate(160%)":"blur(24px) saturate(180%)";
    el.style.backdropFilter=isCard?"blur(12px) saturate(160%)":"blur(24px) saturate(180%)";
  };

  let P=null;
  if(window.trustedTypes&&trustedTypes.createPolicy){
    try{P=trustedTypes.createPolicy("cpJsonpPolicy",{createScriptURL:u=>u});}catch(e){}
  }
  const su=u=>P?P.createScriptURL(u):u;

  let activeKeyHandler=null;
  let currentCancelHandler=null;
  const clearKey=()=>{
    if(activeKeyHandler){
      window.removeEventListener("keydown",activeKeyHandler,true);
      document.removeEventListener("keydown",activeKeyHandler,true);
      activeKeyHandler=null;
    }
  };
  const setKey=fn=>{
    clearKey();
    activeKeyHandler=e=>{
      e.stopPropagation();
      fn(e);
    };
    window.addEventListener("keydown",activeKeyHandler,true);
    document.addEventListener("keydown",activeKeyHandler,true);
  };

  const rm=id=>{
    clearKey();
    if(id==="cpModalOverlay")currentCancelHandler=null;
    const e=document.getElementById(id);
    if(e&&e.parentNode)e.parentNode.removeChild(e);
  };

  const syncToast=()=>{
    const d=document.getElementById("cpLoadingToast");
    if(!d)return;
    const p=getPal();
    applyGlass(d,p,"16px",false);
    const dot=d.querySelector("[data-cp-dot]");
    if(dot)dot.style.background=p.bdrAct;
  };

  const setTema=nuevo=>{
    if(nuevo!=="light"&&nuevo!=="dark")return;
    tema=nuevo;
    try{localStorage.setItem(TKEY,tema);}catch(e){}
    syncToast();
    listeners.forEach(fn=>{try{fn(tema,getPal(tema));}catch(e){}});
  };

  const toggleTema=()=>setTema(tema==="light"?"dark":"light");

  const ld={
    show(m){
      this.hide();
      const p=getPal();
      const d=document.createElement("div");
      d.id="cpLoadingToast";
      d.style.cssText="position:fixed;top:16px;right:16px;z-index:2147483647;padding:10px 15px;font:600 13px -apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',sans-serif;display:flex;align-items:center;gap:10px;pointer-events:none;";
      applyGlass(d,p,"16px",false);
      const dot=document.createElement("span");
      dot.setAttribute("data-cp-dot","1");
      dot.style.cssText="width:10px;height:10px;border-radius:999px;background:"+p.bdrAct+";display:inline-block;flex-shrink:0;";
      const txt=document.createElement("span");
      txt.textContent=m||"Cargando...";
      d.append(dot,txt);
      document.documentElement.appendChild(d);
    },
    hide(){rm("cpLoadingToast");}
  };

  const makePillBtn=(label,title,p,onClick)=>{
    const btn=document.createElement("button");
    btn.type="button";
    btn.title=title;
    btn.textContent=label;
    btn.style.cssText="width:30px;height:30px;border-radius:999px;background:"+p.pillBg+";color:"+p.sub+";border:1px solid "+p.bdr+";font-size:13px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 2px 8px rgba(15,23,42,0.08);";
    btn.onclick=e=>{
      e.stopPropagation();
      if(typeof onClick==="function")onClick(e);
    };
    return btn;
  };

  const makeThemeBtn=p=>makePillBtn(tema==="light"?"🌙":"☀️","Cambiar entre blanco y negro",p,toggleTema);

  const triggerBack=(onBack)=>{
    const cancelFn=currentCancelHandler;
    rm("cpModalOverlay");
    if(typeof onBack==="function"){
      onBack();
    }else if(typeof cancelFn==="function"){
      cancelFn();
    }else{
      document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true,cancelable:true}));
    }
  };

  const mod=(t,s,w="410px",onRedraw=null,onBack=null)=>{
    rm("cpModalOverlay");
    const p=getPal();
    const ov=document.createElement("div");
    ov.id="cpModalOverlay";
    ov.tabIndex=-1;
    ov.style.cssText="position:fixed;inset:0;z-index:2147483646;background:transparent;display:flex;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',sans-serif;font-size:13px;";

    const c=document.createElement("div");
    c.style.cssText="width:100%;max-width:"+w+";padding:18px;max-height:86vh;display:flex;flex-direction:column;gap:10px;overflow-y:auto;box-sizing:border-box;";
    applyGlass(c,p,"24px",false);

    const top=document.createElement("div");
    top.style.cssText="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:1px solid "+p.line+";";

    const left=document.createElement("div");
    left.style.cssText="display:flex;align-items:flex-start;gap:8px;flex:1;min-width:0;";

    const backBtn=makePillBtn("←","Retroceder",p,()=>triggerBack(onBack));

    const head=document.createElement("div");
    head.style.cssText="display:flex;flex-direction:column;gap:2px;flex:1;min-width:0;";
    const h=document.createElement("div");
    h.style.cssText="font-size:15px;font-weight:700;letter-spacing:-0.2px;color:"+p.sub+";";
    h.textContent=t||"";
    head.appendChild(h);
    if(s){
      const m=document.createElement("div");
      m.style.cssText="font-size:11.5px;color:"+p.mut+";white-space:pre-line;";
      m.textContent=s;
      head.appendChild(m);
    }

    left.append(backBtn,head);
    top.append(left,makeThemeBtn(p));
    c.appendChild(top);
    ov.appendChild(c);
    document.documentElement.appendChild(ov);

    const redrawHandler=()=>{
      if(!document.getElementById("cpModalOverlay"))return;
      if(typeof onRedraw==="function")onRedraw();
    };
    if(typeof onRedraw==="function")listeners.push(redrawHandler);

    const origRemove=ov.remove.bind(ov);
    ov.remove=()=>{
      const idx=listeners.indexOf(redrawHandler);
      if(idx!==-1)listeners.splice(idx,1);
      origRemove();
    };

    return{ov,c,p,backBtn};
  };

  const bindListKeys=(btns,onCancel,onPick)=>{
    currentCancelHandler=typeof onCancel==="function"?onCancel:null;
    let idx=0;
    const paint=()=>{
      const p=getPal();
      btns.forEach((b,i)=>{
        const active=i===idx;
        applyGlass(b,p,"16px",true);
        b.style.background=active?p.cardActive:p.cardBg;
        b.style.borderColor=active?p.bdrAct:p.bdr;
        b.style.outline=active?"2px solid "+p.bdrAct:"none";
      });
      if(btns[idx])btns[idx].focus({preventScroll:true});
    };
    btns.forEach((b,i)=>{
      b.addEventListener("mouseenter",()=>{idx=i;paint();});
      b.addEventListener("focus",()=>{idx=i;paint();});
    });
    paint();
    setKey(e=>{
      if(e.key==="Escape"){e.preventDefault();rm("cpModalOverlay");if(onCancel)onCancel();}
      else if(e.key==="ArrowDown"){e.preventDefault();idx=(idx+1)%btns.length;paint();}
      else if(e.key==="ArrowUp"){e.preventDefault();idx=(idx-1+btns.length)%btns.length;paint();}
      else if(e.key==="Enter"){e.preventDefault();if(btns[idx]){const k=idx;rm("cpModalOverlay");onPick(k);}}
      else if(/^[1-9]$/.test(e.key)){
        const n=parseInt(e.key,10)-1;
        if(n>=0&&n<btns.length){e.preventDefault();rm("cpModalOverlay");onPick(n);}
      }
    });
  };
})();
