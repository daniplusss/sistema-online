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
  let goHomeFn=null;
  let menuAbierto=false;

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

  const makeHomeBtn=p=>makePillBtn("🏠","Ir al inicio del menú",p,()=>{
    rm("cpModalOverlay");
    if(typeof goHomeFn==="function")goHomeFn();
  });

  const mod=(t,s,w="410px",onRedraw=null)=>{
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

    left.append(makeHomeBtn(p),head);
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
    let idx=0;
    let settled=false;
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
      if(settled)return;
      if(e.key==="Escape"){e.preventDefault();settled=true;rm("cpModalOverlay");onCancel();}
      else if(e.key==="ArrowDown"){e.preventDefault();idx=(idx+1)%btns.length;paint();}
      else if(e.key==="ArrowUp"){e.preventDefault();idx=(idx-1+btns.length)%btns.length;paint();}
      else if(e.key==="Enter"){e.preventDefault();if(btns[idx]){const k=idx;settled=true;rm("cpModalOverlay");onPick(k);}}
      else if(/^[1-9]$/.test(e.key)){
        const n=parseInt(e.key,10)-1;
        if(n>=0&&n<btns.length){e.preventDefault();settled=true;rm("cpModalOverlay");onPick(n);}
      }
    });
  };

  const cpUI={
    tema:()=>tema,
    paleta:()=>getPal(tema),
    setTema,
    toggleTema,
    irInicio:()=>{rm("cpModalOverlay");if(typeof goHomeFn==="function")goHomeFn();},
    onTemaChange:fn=>{
      if(typeof fn==="function")listeners.push(fn);
    },
    aviso:(m,t="Aviso")=>new Promise(r=>{
      const render=()=>{
        const{c,p}=mod(t,m,"370px",render);
        const b=document.createElement("button");
        b.type="button";
        b.style.cssText="align-self:flex-end;margin-top:4px;padding:9px 16px;border-radius:14px;border:1px solid rgba(255,255,255,0.6);background:"+p.acc+";color:"+p.accTxt+";font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 6px 16px rgba(59,130,246,0.25);";
        b.textContent="Aceptar";
        const done=()=>{rm("cpModalOverlay");r(1);};
        b.onclick=done;
        c.appendChild(b);
        setTimeout(()=>b.focus({preventScroll:true}),15);
        setKey(e=>{
          if(e.key==="Enter"||e.key==="Escape"){e.preventDefault();done();}
        });
      };
      render();
    }),
    confirmar:(m,t="Confirmar")=>new Promise(r=>{
      const render=()=>{
        const{c,p}=mod(t,m,"390px",render);
        const f=document.createElement("div");
        f.style.cssText="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;";
        const no=document.createElement("button");
        no.type="button";
        no.style.cssText="padding:9px 14px;font-size:13px;font-weight:600;cursor:pointer;";
        applyGlass(no,p,"14px",true);
        no.textContent="Cancelar";
        const si=document.createElement("button");
        si.type="button";
        si.style.cssText="padding:9px 16px;border-radius:14px;border:1px solid rgba(255,255,255,0.6);background:"+p.acc+";color:"+p.accTxt+";font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 6px 16px rgba(59,130,246,0.25);";
        si.textContent="Aceptar";
        const cancel=()=>{rm("cpModalOverlay");r(0);};
        const accept=()=>{rm("cpModalOverlay");r(1);};
        no.onclick=cancel;
        si.onclick=accept;
        f.append(no,si);
        c.appendChild(f);
        setTimeout(()=>si.focus({preventScroll:true}),15);
        setKey(e=>{
          if(e.key==="Escape"){e.preventDefault();cancel();}
          else if(e.key==="Enter"){e.preventDefault();accept();}
        });
      };
      render();
    }),
    texto:(m,v="",t="Ingresar dato")=>new Promise(r=>{
      let cur=v||"";
      const render=()=>{
        const{c,p}=mod(t,m,"390px",render);
        const i=document.createElement("input");
        i.type="text";
        i.value=cur;
        i.style.cssText="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:12px;border:1px solid "+p.bdr+";background:"+p.inpBg+";color:"+p.sub+";font-size:13px;font-weight:600;outline:none;";
        i.oninput=()=>{cur=i.value;};
        i.onfocus=()=>{i.style.borderColor=p.bdrAct;};
        i.onblur=()=>{i.style.borderColor=p.bdr;};
        const f=document.createElement("div");
        f.style.cssText="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;";
        const no=document.createElement("button");
        no.type="button";
        no.style.cssText="padding:9px 14px;font-size:13px;font-weight:600;cursor:pointer;";
        applyGlass(no,p,"14px",true);
        no.textContent="Cancelar";
        const ok=document.createElement("button");
        ok.type="button";
        ok.style.cssText="padding:9px 16px;border-radius:14px;border:1px solid rgba(255,255,255,0.6);background:"+p.acc+";color:"+p.accTxt+";font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 6px 16px rgba(59,130,246,0.25);";
        ok.textContent="Aceptar";
        const cancel=()=>{rm("cpModalOverlay");r(null);};
        const submit=()=>{const val=i.value.trim();rm("cpModalOverlay");r(val);};
        no.onclick=cancel;
        ok.onclick=submit;
        f.append(no,ok);
        c.append(i,f);
        setTimeout(()=>{
          i.focus({preventScroll:true});
          i.select();
        },20);
        setKey(e=>{
          if(e.key==="Escape"){e.preventDefault();cancel();}
          else if(e.key==="Enter"&&document.activeElement!==no){e.preventDefault();submit();}
        });
      };
      render();
    }),
    elegir:(ops,t="Selecciona una opción",s="")=>new Promise(r=>{
      const render=()=>{
        const{c,p}=mod(t,s,"420px",render);
        const btns=[];
        ops.forEach((o,i)=>{
          const b=document.createElement("button");
          b.type="button";
          b.style.cssText="width:100%;text-align:left;padding:10px 12px;font-size:13px;font-weight:600;cursor:pointer;";
          applyGlass(b,p,"16px",true);
          b.textContent=(o.key||i+1)+". "+o.label;
          b.onclick=()=>{rm("cpModalOverlay");r(o);};
          c.appendChild(b);
          btns.push(b);
        });
        const x=document.createElement("button");
        x.type="button";
        x.style.cssText="align-self:flex-end;background:none;border:none;color:"+p.mut+";font-size:12px;font-weight:600;cursor:pointer;";
        x.textContent="Cancelar";
        x.onclick=()=>{rm("cpModalOverlay");r(null);};
        c.appendChild(x);
        bindListKeys(btns,()=>r(null),idx=>r(ops[idx]));
      };
      render();
    })
  };
  window.cpUI=cpUI;

  const menu=(d,out)=>new Promise(r=>{
    if(menuAbierto){r(null);return;}
    menuAbierto=true;
    let resolved=false;
    const finish=val=>{
      if(resolved)return;
      resolved=true;
      menuAbierto=false;
      rm("cpModalOverlay");
      r(val);
    };
    const render=()=>{
      if(resolved)return;
      const{c,p}=mod("👤 "+(d.usuario||"Usuario"),"Vigencia: "+(d.vence||"Sin límite"),"390px",render);
      const btns=[];
      d.modulos.forEach((m,i)=>{
        const b=document.createElement("button");
        b.type="button";
        b.style.cssText="width:100%;text-align:left;padding:10px 12px;font-size:13px;font-weight:600;cursor:pointer;";
        applyGlass(b,p,"16px",true);
        b.textContent=(i+1)+". "+m.nombre;
        b.onclick=()=>finish(m);
        c.appendChild(b);
        btns.push(b);
      });
      const f=document.createElement("div");
      f.style.cssText="display:flex;justify-content:space-between;margin-top:4px;padding-top:8px;border-top:1px solid "+p.line+";font-size:12px;";
      const lo=document.createElement("button");
      lo.type="button";
      lo.style.cssText="background:none;border:none;color:"+p.danger+";font-weight:600;cursor:pointer;";
      lo.textContent="🔒 Cambiar clave";
      lo.onclick=()=>{finish(null);out();};
      const cl=document.createElement("button");
      cl.type="button";
      cl.style.cssText="background:none;border:none;color:"+p.mut+";font-weight:600;cursor:pointer;";
      cl.textContent="Cerrar";
      cl.onclick=()=>finish(null);
      f.append(lo,cl);
      c.appendChild(f);
      bindListKeys(btns,()=>finish(null),idx=>finish(d.modulos[idx]));
    };
    render();
  });

  const pedir=async p=>{
    const q=new URLSearchParams(p).toString(),url=U+(U.includes("?")?"&":"?")+q;
    try{
      const res=await fetch(url,{method:"GET",mode:"cors",credentials:"omit",redirect:"follow"});
      if(!res.ok)throw new Error("HTTP "+res.status);
      const txt=await res.text();
      return JSON.parse(txt.replace(/^[a-zA-Z0-9_$]+\(/,"").replace(/\);?\s*$/,""));
    }catch(e1){
      return new Promise((res,rej)=>{
        const cb="cpCb_"+Date.now()+"_"+Math.floor(Math.random()*1e6);
        const tm=setTimeout(()=>{cln();rej(new Error("Fallo red: "+(e1&&e1.message||"Timeout")));},15000);
        const cln=()=>{clearTimeout(tm);delete window[cb];rm(cb);};
        window[cb]=d=>{cln();res(d);};
        const s=document.createElement("script");
        s.id=cb;
        s.src=su(url+"&callback="+cb);
        s.onerror=()=>{cln();rej(new Error("Bloqueo navegador: "+(e1&&e1.message||"onerror")));};
        document.documentElement.appendChild(s);
      });
    }
  };

  (async()=>{
    try{
      let k=localStorage.getItem("cp_suite_key")||"";
      if(!k){k=await cpUI.texto("Ingresa tu clave de acceso:","","Acceso al sistema");if(!k)return;localStorage.setItem("cp_suite_key",k);}
      let did=localStorage.getItem("cp_device_id")||"";
      if(!did){did=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():"dev_"+Date.now();localStorage.setItem("cp_device_id",did);}
      ld.show("Validando clave y cargando menú...");
      const d=await pedir({accion:"menu",clave:k,deviceId:did});
      ld.hide();
      if(!d||!d.ok){localStorage.removeItem("cp_suite_key");await cpUI.aviso((d&&d.error)||"Error de acceso","⚠️ Acceso denegado");return;}
      if(!d.modulos||!d.modulos.length){await cpUI.aviso("No tienes módulos habilitados.","⚠️ Sin módulos");return;}

      let sessionToken=0;
      const runSession=async(token)=>{
        while(token===sessionToken){
          const el=await menu(d,async()=>{localStorage.removeItem("cp_suite_key");await cpUI.aviso("Sesión cerrada.","✅ Sesión cerrada");});
          if(!el||token!==sessionToken)return;
          ld.show("Cargando módulo "+el.nombre+"...");
          const ex=await pedir({accion:"ejecutar",clave:k,modulo:el.id,deviceId:did});
          ld.hide();
          if(token!==sessionToken)return;
          if(!ex||!ex.ok){await cpUI.aviso((ex&&ex.error)||"Error al cargar módulo","⚠️ Error de módulo");continue;}
          const AF=Object.getPrototypeOf(async function(){}).constructor;
          await new AF(ex.codigo)();
          if(token!==sessionToken)return;
        }
      };

      goHomeFn=()=>{
        sessionToken++;
        menuAbierto=false;
        runSession(sessionToken);
      };

      await runSession(sessionToken);
    }catch(e){
      await cpUI.aviso(e.message,"⚠️ Error");
    }finally{
      menuAbierto=false;
      ld.hide();
    }
  })();
})();
