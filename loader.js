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
    glass:"rgba(15,23,42,0.78)",
    card:"rgba(30,41,59,0.62)",
    cardActive:"rgba(59,130,246,0.24)",
    input:"rgba(15,23,42,0.75)",
    text:"#f8fafc",
    muted:"#94a3b8",
    border:"rgba(255,255,255,0.18)",
    borderActive:"#60a5fa",
    accent:"#3b82f6",
    accentText:"#ffffff",
    danger:"#f87171",
    backdrop:"rgba(2,6,23,0.45)",
    shadow:"0 22px 50px rgba(0,0,0,0.52),inset 0 1px 0 rgba(255,255,255,0.16)",
    cardShadow:"0 6px 18px rgba(0,0,0,0.28),inset 0 1px 0 rgba(255,255,255,0.10)"
  }:{
    mode:"light",
    glass:"rgba(248,250,255,0.80)",
    card:"rgba(255,255,255,0.68)",
    cardActive:"rgba(219,234,254,0.88)",
    input:"rgba(255,255,255,0.88)",
    text:"#0f172a",
    muted:"#475569",
    border:"rgba(255,255,255,0.92)",
    borderActive:"#2563eb",
    accent:"#2563eb",
    accentText:"#ffffff",
    danger:"#dc2626",
    backdrop:"rgba(15,23,42,0.28)",
    shadow:"0 22px 50px rgba(15,23,42,0.18),inset 0 1px 0 rgba(255,255,255,0.98)",
    cardShadow:"0 6px 18px rgba(15,23,42,0.06),inset 0 1px 0 rgba(255,255,255,0.92)"
  };

  const applyGlass=(el,pal,radius="14px",isCard=false)=>{
    if(!el)return;
    el.style.background=isCard?pal.card:pal.glass;
    el.style.color=pal.text;
    el.style.border=`1px solid ${pal.border}`;
    el.style.borderRadius=radius;
    el.style.boxShadow=isCard?pal.cardShadow:pal.shadow;
    el.style.webkitBackdropFilter=isCard?"blur(14px) saturate(160%)":"blur(24px) saturate(185%)";
    el.style.backdropFilter=isCard?"blur(14px) saturate(160%)":"blur(24px) saturate(185%)";
  };

  let P=null;
  if(window.trustedTypes&&trustedTypes.createPolicy){
    try{P=trustedTypes.createPolicy("cpJsonpPolicy",{createScriptURL:u=>u});}catch(e){}
  }
  const su=u=>P?P.createScriptURL(u):u;

  let activeKeyHandler=null;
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

  const syncToastTheme=()=>{
    const d=document.getElementById("cpLoadingToast");
    if(!d)return;
    const pal=getPal();
    applyGlass(d,pal,"14px",false);
    const dot=d.querySelector("[data-cp-dot]");
    if(dot)dot.style.background=pal.accent;
  };

  const setTema=(nuevo)=>{
    if(nuevo!=="light"&&nuevo!=="dark")return;
    tema=nuevo;
    try{localStorage.setItem(TKEY,tema);}catch(e){}
    syncToastTheme();
    listeners.forEach(fn=>{try{fn(tema,getPal(tema));}catch(e){}});
  };

  const toggleTema=()=>setTema(tema==="light"?"dark":"light");

  const ld={
    show(m){
      this.hide();
      const pal=getPal();
      const d=document.createElement("div");
      d.id="cpLoadingToast";
      d.style.cssText="position:fixed;top:16px;right:16px;z-index:2147483647;padding:10px 15px;font:600 13px -apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif;display:flex;align-items:center;gap:10px;pointer-events:none;";
      applyGlass(d,pal,"14px",false);
      const dot=document.createElement("span");
      dot.setAttribute("data-cp-dot","1");
      dot.style.cssText=`width:10px;height:10px;border-radius:999px;background:${pal.accent};display:inline-block;flex-shrink:0;`;
      const txt=document.createElement("span");
      txt.textContent=m||"Cargando...";
      d.append(dot,txt);
      document.documentElement.appendChild(d);
    },
    hide(){rm("cpLoadingToast");}
  };

  const makeThemeBtn=()=>{
    const pal=getPal();
    const btn=document.createElement("button");
    btn.type="button";
    btn.title="Alternar tema claro / oscuro";
    btn.textContent=tema==="light"?"🌙":"☀️";
    btn.style.cssText=`width:32px;height:32px;border-radius:999px;border:1px solid ${pal.border};background:${pal.card};color:${pal.text};font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;`;
    btn.onclick=e=>{
      e.stopPropagation();
      toggleTema();
    };
    return btn;
  };

  const mod=(t,s,w="390px",onRedraw=null)=>{
    rm("cpModalOverlay");
    const pal=getPal();
    const ov=document.createElement("div");
    ov.id="cpModalOverlay";
    ov.tabIndex=-1;
    ov.style.cssText=`position:fixed;inset:0;z-index:2147483646;background:${pal.backdrop};-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif;`;
    const c=document.createElement("div");
    c.style.cssText=`width:100%;max-width:${w};padding:18px;max-height:85vh;display:flex;flex-direction:column;gap:8px;overflow-y:auto;box-sizing:border-box;`;
    applyGlass(c,pal,"22px",false);

    const top=document.createElement("div");
    top.style.cssText="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;";

    const headBox=document.createElement("div");
    headBox.style.cssText="display:flex;flex-direction:column;gap:3px;flex:1;";
    const h=document.createElement("div");
    h.style.cssText="font-size:15px;font-weight:700;letter-spacing:-0.2px;";
    h.textContent=t||"";
    headBox.appendChild(h);
    if(s){
      const m=document.createElement("div");
      m.style.cssText=`font-size:12px;color:${pal.muted};white-space:pre-line;`;
      m.textContent=s;
      headBox.appendChild(m);
    }

    top.append(headBox,makeThemeBtn());
    c.appendChild(top);
    ov.appendChild(c);
    document.documentElement.appendChild(ov);

    const unsub=()=>{
      const idx=listeners.indexOf(redrawHandler);
      if(idx!==-1)listeners.splice(idx,1);
    };
    const redrawHandler=()=>{
      if(!document.getElementById("cpModalOverlay"))return;
      if(typeof onRedraw==="function")onRedraw();
    };
    if(typeof onRedraw==="function")listeners.push(redrawHandler);

    const origRemove=ov.remove.bind(ov);
    ov.remove=()=>{unsub();origRemove();};

    return{ov,c,pal};
  };

  const bindListKeys=(btns,onCancel,onPick,getPalFn=getPal)=>{
    let idx=0;
    const paint=()=>{
      const pal=getPalFn();
      btns.forEach((b,i)=>{
        const active=i===idx;
        applyGlass(b,pal,"14px",true);
        b.style.borderColor=active?pal.borderActive:pal.border;
        b.style.background=active?pal.cardActive:pal.card;
        b.style.outline=active?`2px solid ${pal.borderActive}`:"none";
      });
      if(btns[idx])btns[idx].focus({preventScroll:true});
    };
    btns.forEach((b,i)=>{
      b.addEventListener("mouseenter",()=>{idx=i;paint();});
      b.addEventListener("focus",()=>{idx=i;paint();});
    });
    paint();
    setKey(e=>{
      if(e.key==="Escape"){e.preventDefault();rm("cpModalOverlay");onCancel();}
      else if(e.key==="ArrowDown"){e.preventDefault();idx=(idx+1)%btns.length;paint();}
      else if(e.key==="ArrowUp"){e.preventDefault();idx=(idx-1+btns.length)%btns.length;paint();}
      else if(e.key==="Enter"){e.preventDefault();if(btns[idx]){const k=idx;rm("cpModalOverlay");onPick(k);}}
      else if(/^[1-9]$/.test(e.key)){
        const n=parseInt(e.key,10)-1;
        if(n>=0&&n<btns.length){e.preventDefault();rm("cpModalOverlay");onPick(n);}
      }
    });
    return paint;
  };

  const cpUI={
    tema:()=>tema,
    paleta:()=>getPal(tema),
    setTema,
    toggleTema,
    onTemaChange:fn=>{
      if(typeof fn==="function")listeners.push(fn);
    },
    aviso:(m,t="Aviso")=>new Promise(r=>{
      const render=()=>{
        const{c,pal}=mod(t,m,"360px",render);
        const b=document.createElement("button");
        b.type="button";
        b.style.cssText=`align-self:flex-end;margin-top:8px;padding:8px 16px;border-radius:12px;border:1px solid ${pal.border};background:${pal.accent};color:${pal.accentText};font-size:13px;font-weight:600;cursor:pointer;`;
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
        const{c,pal}=mod(t,m,"380px",render);
        const f=document.createElement("div");
        f.style.cssText="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;";
        const no=document.createElement("button");
        no.type="button";
        no.style.cssText=`padding:8px 14px;border-radius:12px;font-size:13px;font-weight:600;cursor:pointer;`;
        applyGlass(no,pal,"12px",true);
        no.textContent="Cancelar";
        const si=document.createElement("button");
        si.type="button";
        si.style.cssText=`padding:8px 14px;border-radius:12px;border:1px solid ${pal.border};background:${pal.accent};color:${pal.accentText};font-size:13px;font-weight:600;cursor:pointer;`;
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
      let currentVal=v||"";
      const render=()=>{
        const{c,pal}=mod(t,m,"380px",render);
        const i=document.createElement("input");
        i.type="text";
        i.value=currentVal;
        i.style.cssText=`width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid ${pal.border};background:${pal.input};color:${pal.text};font-size:13px;font-weight:600;outline:none;`;
        i.oninput=()=>{currentVal=i.value;};
        const f=document.createElement("div");
        f.style.cssText="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;";
        const no=document.createElement("button");
        no.type="button";
        no.style.cssText="padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;";
        applyGlass(no,pal,"12px",true);
        no.textContent="Cancelar";
        const ok=document.createElement("button");
        ok.type="button";
        ok.style.cssText=`padding:8px 14px;border-radius:12px;border:1px solid ${pal.border};background:${pal.accent};color:${pal.accentText};font-size:13px;font-weight:600;cursor:pointer;`;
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
        const{c,pal}=mod(t,s,"410px",render);
        const btns=[];
        ops.forEach((o,i)=>{
          const b=document.createElement("button");
          b.type="button";
          b.style.cssText="width:100%;text-align:left;padding:10px 12px;font-size:13px;font-weight:600;cursor:pointer;";
          applyGlass(b,pal,"14px",true);
          b.textContent=(o.key||i+1)+". "+o.label;
          b.onclick=()=>{rm("cpModalOverlay");r(o);};
          c.appendChild(b);
          btns.push(b);
        });
        const x=document.createElement("button");
        x.type="button";
        x.style.cssText=`align-self:flex-end;background:none;border:none;color:${pal.muted};font-size:12px;font-weight:600;cursor:pointer;`;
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
    const render=()=>{
      const{c,pal}=mod("👤 "+(d.usuario||"Usuario"),"Vigencia: "+(d.vence||"Sin límite"),"370px",render);
      const btns=[];
      d.modulos.forEach((m,i)=>{
        const b=document.createElement("button");
        b.type="button";
        b.style.cssText="width:100%;text-align:left;padding:10px 12px;font-size:13px;font-weight:600;cursor:pointer;";
        applyGlass(b,pal,"14px",true);
        b.textContent=(i+1)+". "+m.nombre;
        b.onclick=()=>{rm("cpModalOverlay");r(m);};
        c.appendChild(b);
        btns.push(b);
      });
      const f=document.createElement("div");
      f.style.cssText="display:flex;justify-content:space-between;margin-top:8px;font-size:12px;";
      const lo=document.createElement("button");
      lo.type="button";
      lo.style.cssText=`background:none;border:none;color:${pal.danger};font-weight:600;cursor:pointer;`;
      lo.textContent="🔒 Cambiar clave";
      lo.onclick=()=>{rm("cpModalOverlay");r(null);out();};
      const cl=document.createElement("button");
      cl.type="button";
      cl.style.cssText=`background:none;border:none;color:${pal.muted};font-weight:600;cursor:pointer;`;
      cl.textContent="Cerrar";
      cl.onclick=()=>{rm("cpModalOverlay");r(null);};
      f.append(lo,cl);
      c.appendChild(f);
      bindListKeys(btns,()=>r(null),idx=>r(d.modulos[idx]));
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
      const el=await menu(d,async()=>{localStorage.removeItem("cp_suite_key");await cpUI.aviso("Sesión cerrada.","✅ Sesión cerrada");});
      if(!el)return;
      ld.show("Cargando módulo "+el.nombre+"...");
      const ex=await pedir({accion:"ejecutar",clave:k,modulo:el.id,deviceId:did});
      ld.hide();
      if(!ex||!ex.ok){await cpUI.aviso((ex&&ex.error)||"Error al cargar módulo","⚠️ Error de módulo");return;}
      const AF=Object.getPrototypeOf(async function(){}).constructor;
      await new AF(ex.codigo)();
    }catch(e){
      await cpUI.aviso(e.message,"⚠️ Error");
    }finally{
      ld.hide();
    }
  })();
})();
