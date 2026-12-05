(function(){
  const U="https://script.google.com/macros/s/AKfycby8tC6_6bzxYb5GWzyB6NJN5eRsFJtWNsf61XlHrLbeVN4N8dHh0Oj0OJQxVSh612vy/exec";
  const TKEY="cpTheme";
  const KKEY="cpKey";
  const listeners=[];

  let tema="light";
  try{
    const saved=localStorage.getItem(TKEY);
    if(saved==="dark"||saved==="light")tema=saved;
  }catch(e){}

  let clave="";
  try{
    clave=localStorage.getItem(KKEY)||"";
  }catch(e){}

  const setClave=nueva=>{
    clave=(nueva||"").trim();
    try{
      if(clave)localStorage.setItem(KKEY,clave);
      else localStorage.removeItem(KKEY);
    }catch(e){}
  };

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
  let activeBackFn=null;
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
    if(id==="cpModalOverlay")activeBackFn=null;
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

  const makeBackBtn=(p,onBack)=>{
    const btn=makePillBtn("←","Retroceder",p,()=>{
      const fn=onBack||activeBackFn;
      rm("cpModalOverlay");
      if(typeof fn==="function")fn();
    });
    btn.style.fontSize="14px";
    return btn;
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
    left.style.cssText="display:flex;align-items:flex-start;gap:8px;flex:1;";

    const head=document.createElement("div");
    head.style.cssText="display:flex;flex-direction:column;gap:2px;flex:1;";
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

    left.append(makeBackBtn(p,onBack),head);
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

    return{ov,c,p};
  };

  const bindListKeys=(btns,onCancel,onPick)=>{
    activeBackFn=typeof onCancel==="function"?onCancel:null;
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

  window.cpUI={
    elegir(ops,t,s){
      return new Promise(res=>{
        const draw=()=>{
          const{c}=mod(t,s,"410px",draw,()=>res(null));
          const list=document.createElement("div");
          list.style.cssText="display:flex;flex-direction:column;gap:7px;";
          const btns=ops.map((o,i)=>{
            const b=document.createElement("button");
            b.type="button";
            b.style.cssText="width:100%;text-align:left;padding:10px 12px;font:600 13px -apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',sans-serif;cursor:pointer;display:flex;align-items:center;gap:8px;box-sizing:border-box;";
            const num=document.createElement("span");
            num.style.cssText="font-size:11px;opacity:.7;min-width:16px;";
            num.textContent=(i+1)+".";
            const lbl=document.createElement("span");
            lbl.textContent=o.label||String(o.key);
            b.append(num,lbl);
            b.onclick=()=>{rm("cpModalOverlay");res(o);};
            list.appendChild(b);
            return b;
          });
          c.appendChild(list);
          bindListKeys(btns,()=>res(null),k=>res(ops[k]));
        };
        draw();
      });
    },
    texto(msg,defVal,t,upper,s){
      return new Promise(res=>{
        const draw=()=>{
          const{c,p}=mod(t||"Dato",msg||s||"","410px",draw,()=>res(null));
          activeBackFn=()=>res(null);
          const inp=document.createElement("input");
          inp.type="text";
          inp.value=defVal||"";
          inp.style.cssText="width:100%;padding:9px 11px;border-radius:12px;border:1px solid "+p.bdr+";background:"+p.inpBg+";color:"+p.txt+";font:500 13px -apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',sans-serif;box-sizing:border-box;outline:none;";
          const bOk=document.createElement("button");
          bOk.type="button";
          bOk.textContent="Aceptar";
          bOk.style.cssText="align-self:flex-end;padding:7px 14px;border-radius:999px;background:"+p.acc+";color:"+p.accTxt+";border:1px solid "+p.bdrAct+";font-weight:700;cursor:pointer;";
          const enviar=()=>{const v=upper?inp.value.toUpperCase():inp.value;rm("cpModalOverlay");res(v);};
          bOk.onclick=enviar;
          c.append(inp,bOk);
          setTimeout(()=>inp.focus(),20);
          setKey(e=>{
            if(e.key==="Escape"){e.preventDefault();rm("cpModalOverlay");res(null);}
            else if(e.key==="Enter"){e.preventDefault();enviar();}
          });
        };
        draw();
      });
    },
    confirmar(msg,t,s){
      return new Promise(res=>{
        const draw=()=>{
          const{c,p}=mod(t||"Confirmar",msg||s||"","390px",draw,()=>res(false));
          activeBackFn=()=>res(false);
          const row=document.createElement("div");
          row.style.cssText="display:flex;gap:8px;justify-content:flex-end;";
          const bNo=document.createElement("button");
          bNo.type="button";
          bNo.textContent="Cancelar";
          bNo.style.cssText="padding:7px 12px;border-radius:999px;background:"+p.pillBg+";color:"+p.danger+";border:1px solid "+p.bdr+";font-weight:700;cursor:pointer;";
          bNo.onclick=()=>{rm("cpModalOverlay");res(false);};
          const bOk=document.createElement("button");
          bOk.type="button";
          bOk.textContent="Aceptar";
          bOk.style.cssText="padding:7px 14px;border-radius:999px;background:"+p.acc+";color:"+p.accTxt+";border:1px solid "+p.bdrAct+";font-weight:700;cursor:pointer;";
          bOk.onclick=()=>{rm("cpModalOverlay");res(true);};
          row.append(bNo,bOk);
          c.appendChild(row);
          setKey(e=>{
            if(e.key==="Escape"){e.preventDefault();rm("cpModalOverlay");res(false);}
            else if(e.key==="Enter"){e.preventDefault();rm("cpModalOverlay");res(true);}
          });
        };
        draw();
      });
    },
    aviso(msg,t,s){
      return new Promise(res=>{
        const draw=()=>{
          const{c,p}=mod(t||"Aviso",msg||s||"","390px",draw,()=>res(true));
          activeBackFn=()=>res(true);
          const bOk=document.createElement("button");
          bOk.type="button";
          bOk.textContent="Entendido";
          bOk.style.cssText="align-self:flex-end;padding:7px 14px;border-radius:999px;background:"+p.acc+";color:"+p.accTxt+";border:1px solid "+p.bdrAct+";font-weight:700;cursor:pointer;";
          bOk.onclick=()=>{rm("cpModalOverlay");res(true);};
          c.appendChild(bOk);
          setKey(e=>{
            if(e.key==="Escape"||e.key==="Enter"){e.preventDefault();rm("cpModalOverlay");res(true);}
          });
        };
        draw();
      });
    },
    tema:()=>tema,setTema,toggleTema,paleta:()=>getPal(tema),
    onTemaChange(fn){listeners.push(fn);return()=>{const i=listeners.indexOf(fn);if(i!==-1)listeners.splice(i,1);};},
    getClave:()=>clave,
    setClave,
    pedirClave:async(motivo)=>{
      const val=await window.cpUI.texto(
        motivo||"Ingresa la clave de acceso:",
        clave,
        "Clave de acceso",
        false,
        "Se guardará en este navegador para próximas cargas."
      );
      if(val===null)return null;
      setClave(val);
      return clave;
    }
  };

  const pedirYReintentar=async(msgError)=>{
    const nueva=await window.cpUI.pedirClave(msgError||"Ingresa una clave de acceso:");
    if(nueva!==null){
      cargar(true);
    }
  };

  const cargar=(esReintento=false)=>{
    const cb="cpCb_"+Date.now()+"_"+Math.random().toString(36).slice(2);
    window[cb]=res=>{
      try{delete window[cb];}catch(e){}
      ld.hide();
      if(!res||!res.ok){
        const errMsg=(res&&res.error)||"Error al cargar";
        if(/clave/i.test(errMsg)||esReintento){
          pedirYReintentar(errMsg);
        }else{
          window.cpUI.aviso(errMsg,"⚠️ Error").then(()=>pedirYReintentar(errMsg));
        }
        return;
      }
      try{new Function(res.code)();}catch(err){
        window.cpUI.aviso("Error ejecutando script: "+err.message,"⚠️ Error");
      }
    };
    ld.show(clave?"Verificando clave...":"Cargando...");
    const s=document.createElement("script");
    const params="callback="+encodeURIComponent(cb)+(clave?"&key="+encodeURIComponent(clave)+"&clave="+encodeURIComponent(clave):"");
    s.src=su(U+"?"+params);
    s.onerror=()=>{
      try{delete window[cb];}catch(e){}
      ld.hide();
      window.cpUI.aviso("No se pudo conectar con Google Apps Script","⚠️ Error de red");
    };
    document.documentElement.appendChild(s);
  };

  cargar(false);
})();
