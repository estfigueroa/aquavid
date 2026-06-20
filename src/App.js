import { useState, useEffect, useRef } from "react";

const C = {
  bg: "#070e1a",
  card: "rgba(15, 25, 45, 0.6)",
  border: "rgba(255, 255, 255, 0.08)",
  accent: "#00e5c7",
  blue: "#3b9eff",
  gold: "#f5c518",
  green: "#22d37a",
  red: "#ff4d6d",
  orange: "#fb8c00",
  purple: "#a78bfa",
  text: "#e2e8f0",
  muted: "#64748b",
};

const PANELES = [
  {id:"P-01",sector:"A",fila:1,nombre:"Módulo A-1",x:72, y:52, watts:412,agua:94, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:91,ultima_insp:"2025-04-28",dias:16,efic:97,temp:38,estado:"operativo",   alerta:null},
  {id:"P-02",sector:"A",fila:2,nombre:"Módulo A-2",x:120,y:52, watts:398,agua:87, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:88,ultima_insp:"2025-04-28",dias:16,efic:95,temp:39,estado:"operativo",   alerta:null},
  {id:"P-03",sector:"A",fila:3,nombre:"Módulo A-3",x:168,y:52, watts:201,agua:43, modo:"⚠️ Parcial", motor1:"FALLO", motor2:"OK",      bat:72,ultima_insp:"2025-03-10",dias:65,efic:51,temp:52,estado:"mantenimiento",alerta:"Motor 1 (engranaje) con fallo. Producción al 51%."},
  {id:"P-04",sector:"A",fila:4,nombre:"Módulo A-4",x:216,y:52, watts:425,agua:98, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:95,ultima_insp:"2025-05-01",dias:13,efic:99,temp:36,estado:"operativo",   alerta:null},
  {id:"P-05",sector:"B",fila:1,nombre:"Módulo B-1",x:72, y:118,watts:387,agua:81, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:84,ultima_insp:"2025-04-20",dias:24,efic:93,temp:40,estado:"operativo",   alerta:null},
  {id:"P-06",sector:"B",fila:2,nombre:"Módulo B-2",x:120,y:118,watts:0,  agua:0,  modo:"🔴 Offline", motor1:"FALLO", motor2:"FALLO",   bat:12,ultima_insp:"2025-02-14",dias:89,efic:0, temp:61,estado:"fallo",       alerta:"Sin respuesta. Ambos motores fallidos. Temperatura crítica 61°C."},
  {id:"P-07",sector:"B",fila:3,nombre:"Módulo B-3",x:168,y:118,watts:401,agua:90, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:89,ultima_insp:"2025-04-28",dias:16,efic:96,temp:37,estado:"operativo",   alerta:null},
  {id:"P-08",sector:"B",fila:4,nombre:"Módulo B-4",x:216,y:118,watts:415,agua:93, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:92,ultima_insp:"2025-05-02",dias:12,efic:98,temp:35,estado:"operativo",   alerta:null},
  {id:"P-09",sector:"C",fila:1,nombre:"Módulo C-1",x:72, y:184,watts:355,agua:76, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:81,ultima_insp:"2025-04-15",dias:29,efic:90,temp:41,estado:"operativo",   alerta:null},
  {id:"P-10",sector:"C",fila:2,nombre:"Módulo C-2",x:120,y:184,watts:389,agua:84, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:86,ultima_insp:"2025-04-22",dias:22,efic:94,temp:38,estado:"operativo",   alerta:null},
  {id:"P-11",sector:"C",fila:3,nombre:"Módulo C-3",x:168,y:184,watts:310,agua:67, modo:"🔧 Mant.",   motor1:"OK",    motor2:"REVISION",bat:78,ultima_insp:"2025-03-28",dias:47,efic:78,temp:44,estado:"mantenimiento",alerta:"Motor 2 (anclaje) en revisión preventiva. Programar en 3 días."},
  {id:"P-12",sector:"C",fila:4,nombre:"Módulo C-4",x:216,y:184,watts:420,agua:96, modo:"☀️ Solar",   motor1:"OK",    motor2:"OK",      bat:94,ultima_insp:"2025-05-03",dias:11,efic:99,temp:36,estado:"operativo",   alerta:null},
];

const initialData = {niebla:187,rocio:23,solar:14.4,piscina_pct:94,piscina_l:16920,riego_l:2340,riego_sectores:"3 y 7",acuifero_l:0,timestamp:new Date().toLocaleTimeString("es-CL",{hour:"2-digit",minute:"2-digit"})};

const sc = s => s==="operativo"?C.green:s==="mantenimiento"?C.orange:C.red;
const sl = s => s==="operativo"?"Operativo":s==="mantenimiento"?"Mantención":"Fallo Crítico";

const Icon = ({name,size=20,color="currentColor"})=>{
  const p={
    droplet:"M12 2C8.7 2 6 4.7 6 8c0 4 4.7 8.6 5.3 9.1.2.2.5.3.7.3s.5-.1.7-.3C13.3 16.6 18 12 18 8c0-3.3-2.7-6-6-6zm0 15.4C10.3 15.6 8 12.5 8 8c0-2.2 1.8-4 4-4s4 1.8 4 4c0 4.5-2.3 7.6-4 9.4z",
    snowflake:"M22 11h-4.17l2.24-2.24-1.41-1.41L15 11h-2V9l3.66-3.66-1.41-1.41L13 6.17V2h-2v4.17L8.76 3.93 7.34 5.34 11 9v2H9L5.34 7.34 3.93 8.76 6.17 11H2v2h4.17l-2.24 2.24 1.41 1.41L9 13h2v2l-3.66 3.66 1.41 1.41L11 17.83V22h2v-4.17l2.24 2.24 1.41-1.41L13 15v-2h2l3.66 3.66 1.41-1.41L17.83 13H22v-2z",
    bolt:"M7 2v11h3v9l7-12h-4l4-8z",
    pool:"M22 21c-1.1 0-1.9-.4-2.5-1-.6-.6-1.4-1-2.5-1s-1.9.4-2.5 1c-.6.6-1.4 1-2.5 1s-1.9-.4-2.5-1c-.6-.6-1.4-1-2.5-1s-1.9.4-2.5 1c-.6.6-1.4 1-2.5 1v-2c1.1 0 1.9-.4 2.5-1 .6-.6 1.4-1 2.5-1s1.9.4 2.5 1c.6.6 1.4 1 2.5 1s1.9-.4 2.5-1c.6-.6 1.4-1 2.5-1 1.1 0 1.9.4 2.5 1 .6.6 1.4 1 2.5 1v2zm0-4c-1.1 0-1.9-.4-2.5-1-.6-.6-1.4-1-2.5-1s-1.9.4-2.5 1c-.6.6-1.4 1-2.5 1s-1.9-.4-2.5-1c-.6-.6-1.4-1-2.5-1s-1.9.4-2.5 1c-.6.6-1.4 1-2.5 1v-2c1.1 0 1.9-.4 2.5-1 .6-.6 1.4-1 2.5-1s1.9.4 2.5 1c.6.6 1.4 1 2.5 1s1.9-.4 2.5-1c.6-.6 1.4-1 2.5-1 1.1 0 1.9.4 2.5 1 .6.6 1.4 1 2.5 1v2zm-4-9c0 2.2-1.8 4-4 4S10 10.2 10 8c0-1.5.8-2.8 2-3.4V3h4v1.6c1.2.6 2 1.9 2 3.4z",
    leaf:"M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2-8 2s8-2 8 6z",
    drone:"M12 6C9.79 6 8 7.79 8 10s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-1-9h2V1h-2v2zm0 16h2v-2h-2v2zm8-9h2v-2h-2v2zM1 11h2V9H1v2zm17.66-6.24l-1.41-1.41-1.42 1.41 1.41 1.42 1.42-1.42zm-14.9 14.9l1.41 1.41 1.41-1.41-1.41-1.41-1.41 1.41zm12.07-.01l1.41 1.41 1.41-1.41-1.41-1.41-1.41 1.41zM4.93 5.34L3.52 6.75l1.41 1.41 1.41-1.42-1.41-1.4z",
    bell:"M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
    robot:"M20 9V7c0-1.1-.9-2-2-2h-3c0-1.66-1.34-3-3-3S9 3.34 9 5H6c-1.1 0-2 .9-2 2v2c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2v2c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-2c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2zm-2 10H6V7h12v12zm-9-6h2v2h-2v-2zm4 0h2v2h-2v-2z",
    send:"M2.01 21L23 12 2.01 3 2 10l15 2-15 2z",
    warning:"M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
    home:"M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
    solar:"M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2v-2H2v2zm18 0h2v-2h-2v2zM11 2v2h2V2h-2zm0 20v-2h2v2h-2zM5.99 4.58l-1.42 1.42 1.41 1.41 1.42-1.42L5.99 4.58zm12.03 12.03l-1.42 1.42 1.41 1.41 1.42-1.42-1.41-1.41zM18.36 5.99l-1.41 1.42 1.42 1.41 1.41-1.42-1.42-1.41zM5.62 17.61l-1.41 1.42 1.42 1.41 1.41-1.42-1.42-1.41z",
    wrench:"M15.5 2.1L11.51 6.1l1.41 1.41 3.99-3.99c.78.31 1.49.82 2.09 1.41.59.6 1.1 1.31 1.41 2.09L16.4 11H13V7.6L9 11.51v3.88l-6.79 6.79 1.41 1.41L10.41 17H14.5l3.99-3.99c.31.78.41 1.65.24 2.52l-.05.22 1.56 1.56.09-.22C21.01 15.39 21 13 19.87 11.1c-.81-1.35-1.97-2.46-3.37-3.24L19.87 4.5 18.45 3.1l-2.95 2.95-1.41-1.41 1.41-2.54z",
    map:"M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z",
    close:"M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
    therm:"M15 13V5c0-1.66-1.34-3-3-3S9 3.34 9 5v8c-1.21.91-2 2.37-2 4 0 2.76 2.24 5 5 5s5-2.24 5-5c0-1.63-.79-3.09-2-4zm-4-2V5c0-.55.45-1 1-1s1 .45 1 1v2h-2v2h2v2h-2z",
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d={p[name]||""}/></svg>;
};

// ─── Componente de Fondo Animado ─────────────────────────────────────────────
const AnimatedBackground = () => (
  <div style={{position:"fixed",inset:0,overflow:"hidden",zIndex:0,pointerEvents:"none"}}>
    <div style={{
      position:"absolute",inset:"-50%",
      background:"radial-gradient(circle at 20% 50%, rgba(0,229,199,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(59,158,255,0.15) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(167,139,250,0.1) 0%, transparent 40%)",
      animation:"gradientMove 15s ease-in-out infinite",
      filter:"blur(60px)"
    }}/>
    
    {[...Array(5)].map((_,i) => (
      <div key={i} style={{
        position:"absolute",
        width:`${150 + i * 50}px`,
        height:`${150 + i * 50}px`,
        borderRadius:"50%",
        background:`radial-gradient(circle, ${i % 2 === 0 ? 'rgba(0,229,199,0.2)' : 'rgba(59,158,255,0.15)'} 0%, transparent 70%)`,
        filter:"blur(40px)",
        left:`${10 + i * 20}%`,
        top:`${20 + (i % 3) * 25}%`,
        animation:`float ${8 + i * 2}s ease-in-out infinite`,
        animationDelay:`${i * 0.5}s`
      }}/>
    ))}
    
    {[...Array(15)].map((_,i) => (
      <div key={i} style={{
        position:"absolute",
        width:"2px",
        height:"2px",
        background:"rgba(0,229,199,0.6)",
        borderRadius:"50%",
        left:`${Math.random() * 100}%`,
        top:`${Math.random() * 100}%`,
        animation:`particleFloat ${10 + Math.random() * 10}s linear infinite`,
        animationDelay:`${Math.random() * 5}s`,
        boxShadow:"0 0 8px rgba(0,229,199,0.8)"
      }}/>
    ))}
  </div>
);

// ─── Componente de Progreso Circular ─────────────────────────────────────────
const CircularProgress = ({percentage, size=120, strokeWidth=8, color=C.accent, sublabel}) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedValue / 100) * circumference;
  
  useEffect(() => {
    const timer = setTimeout(() => {
      const duration = 1500;
      const steps = 60;
      const increment = percentage / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= percentage) {
          setAnimatedValue(percentage);
          clearInterval(interval);
        } else {
          setAnimatedValue(current);
        }
      }, duration / steps);
      return () => clearInterval(interval);
    }, 300);
    return () => clearTimeout(timer);
  }, [percentage]);
  
  return (
    <div style={{position:"relative",display:"inline-flex",flexDirection:"column",alignItems:"center"}}>
      <div style={{position:"relative",width:size,height:size}}>
        <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
          <circle
            cx={size/2}
            cy={size/2}
            r={radius}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <circle
            cx={size/2}
            cy={size/2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{transition:"stroke-dashoffset 0.5s ease",filter:`drop-shadow(0 0 8px ${color})`}}
          />
        </svg>
        <div style={{
          position:"absolute",inset:0,
          display:"flex",flexDirection:"column",
          alignItems:"center",justifyContent:"center"
        }}>
          <span style={{
            fontSize:28,fontWeight:800,color:C.text,
            fontFamily:"monospace",textShadow:`0 0 20px ${color}40`
          }}>
            {Math.round(animatedValue)}%
          </span>
        </div>
      </div>
      {sublabel && <span style={{color:C.text,fontSize:12,marginTop:8,fontWeight:600}}>{sublabel}</span>}
    </div>
  );
};

// ─── Componente de Contador Animado ──────────────────────────────────────────
const AnimatedCounter = ({value, duration=2000, suffix="", prefix=""}) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * value));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value, duration]);
  
  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

// ─── Mapa SVG del viñedo ─────────────────────────────────────────────────────
const MapaViñedo = ({paneles,selected,onSelect})=>{
  const W=310,H=265;
  const sectores=[
    {id:"A",x:40,y:28,w:213,h:52,label:"Sector A — Sauvignon Blanc",col:C.accent},
    {id:"B",x:40,y:94,w:213,h:52,label:"Sector B — Chardonnay",col:C.blue},
    {id:"C",x:40,y:160,w:213,h:52,label:"Sector C — Pinot Noir",col:C.gold},
  ];
  return (
    <div className="glass-card" style={{borderRadius:20,overflow:"hidden",padding:0}}>
      <div style={{padding:"16px 20px 10px",display:"flex",alignItems:"center",justifyContent:"space-between",background:"linear-gradient(135deg, rgba(0,229,199,0.1), transparent)"}}>
        <span style={{color:C.accent,fontSize:11,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",textShadow:"0 0 20px rgba(0,229,199,0.5)"}}>🗺 Mapa del Viñedo</span>
        <div style={{display:"flex",gap:12}}>
          {[["Operativo",C.green],["Mantención",C.orange],["Fallo",C.red]].map(([l,col])=>(
            <div key={l} style={{display:"flex",alignItems:"center",gap:4}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:col,boxShadow:`0 0 10px ${col}`}}/>
              <span style={{color:C.muted,fontSize:10}}>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{display:"block"}}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <rect width={W} height={H} fill="transparent"/>
        {Array.from({length:8},(_,i)=><line key={`v${i}`} x1={40+i*28} y1={18} x2={40+i*28} y2={H-8} stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>)}
        {Array.from({length:9},(_,i)=><line key={`h${i}`} x1={28} y1={18+i*28} x2={W-8} y2={18+i*28} stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>)}
        
        {sectores.map(s=>(
          <g key={s.id}>
            <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={8} fill={`${s.col}08`} stroke={s.col} strokeWidth="1" strokeDasharray="4 4" opacity="0.5"/>
            <text x={s.x+8} y={s.y+14} fontSize={7.5} fill={s.col} fontFamily="monospace" fontWeight="bold" opacity="0.8">{s.label}</text>
          </g>
        ))}
        
        {paneles.map(p=>{
          const col=sc(p.estado);
          const isSel=selected?.id===p.id;
          const isAlert=p.estado!=="operativo";
          return (
            <g key={p.id} onClick={()=>onSelect(p.id===selected?.id?null:p)} style={{cursor:"pointer"}}>
              {isAlert && <circle cx={p.x} cy={p.y} r={18} fill={col} opacity="0.2" className="pulse-alert"/>}
              {isSel && <circle cx={p.x} cy={p.y} r={22} fill="none" stroke={col} strokeWidth="2" strokeDasharray="4 3" filter="url(#glow)"/>}
              
              <rect x={p.x-12} y={p.y-9} width={24} height={18} rx={4} fill={isSel?"rgba(255,255,255,0.15)":"rgba(10, 22, 40, 0.9)"} stroke={col} strokeWidth={isSel?2:1} filter={isSel?"url(#glow)":""}/>
              {[0,1,2].map(i=><line key={i} x1={p.x-7+i*7} y1={p.y-5} x2={p.x-7+i*7} y2={p.y+5} stroke={col} strokeWidth="1" opacity="0.8"/>)}
              
              <circle cx={p.x+10} cy={p.y-8} r={4} fill={col} filter="url(#glow)"/>
              {isAlert && <circle cx={p.x+10} cy={p.y-8} r={1.5} fill="#fff"/>}
              
              <text x={p.x} y={p.y+23} textAnchor="middle" fontSize={7} fill={isSel?C.text:C.muted} fontFamily="monospace" fontWeight={isSel?"bold":"normal"}>{p.id}</text>
            </g>
          );
        })}
        
        <g transform={`translate(${W-24},${H-24})`}>
          <circle r={12} fill="rgba(10, 22, 40, 0.9)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
          <text textAnchor="middle" y={-3} fontSize={8} fill={C.accent} fontWeight="bold">N</text>
          <line x1={0} y1={-9} x2={0} y2={-1} stroke={C.accent} strokeWidth={1.5}/>
          <line x1={0} y1={1}  x2={0} y2={9}  stroke={C.muted}   strokeWidth={1}/>
        </g>
      </svg>
    </div>
  );
};

// ─── Modal detalle panel ─────────────────────────────────────────────────────
const PanelModal = ({panel,onClose,onMantener})=>{
  if(!panel) return null;
  const col=sc(panel.estado);
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",backdropFilter:"blur(8px)",zIndex:200,display:"flex",alignItems:"flex-end",justifyContent:"center"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} className="glass-card" style={{borderRadius:"28px 28px 0 0",width:"100%",maxWidth:430,padding:"28px 24px 36px",animation:"slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",maxHeight:"90vh",overflowY:"auto",borderBottom:"none",background:"rgba(15, 25, 45, 0.98)",boxShadow:"0 -20px 60px rgba(0,0,0,0.5)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
          <div>
            <div style={{color:C.text,fontWeight:800,fontSize:24,background:`linear-gradient(135deg, ${C.text}, ${C.accent})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{panel.nombre}</div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginTop:8}}>
              <span style={{color:col,fontSize:12,fontWeight:700,background:`${col}22`,padding:"4px 10px",borderRadius:8,border:`1px solid ${col}33`}}>{sl(panel.estado)}</span>
              <span style={{color:C.muted,fontSize:12}}>{panel.modo} · Sector {panel.sector}</span>
            </div>
          </div>
          <button onClick={onClose} style={{background:"rgba(255,255,255,0.05)",border:"none",cursor:"pointer",padding:10,borderRadius:"50%",display:"flex",transition:"all 0.2s"}}><Icon name="close" size={20} color={C.muted}/></button>
        </div>

        {panel.alerta&&(
          <div style={{background:"rgba(255, 77, 109, 0.15)",border:`1px solid ${C.red}44`,borderRadius:16,padding:"16px 18px",marginBottom:20,display:"flex",gap:12,alignItems:"flex-start",boxShadow:`0 4px 20px rgba(255,77,109,0.2)`}}>
            <Icon name="warning" size={20} color={C.red}/>
            <span style={{color:"#ffaaaa",fontSize:13,lineHeight:1.6}}>{panel.alerta}</span>
          </div>
        )}

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
          {[
            {icon:"bolt",  color:C.gold,   label:"Potencia",    value:`${panel.watts} W`,  sub:`Eficiencia ${panel.efic}%`},
            {icon:"droplet",color:C.blue,  label:"Agua hoy",    value:`${panel.agua} L`,   sub:"Niebla + Rocío"},
            {icon:"therm", color:panel.temp>55?C.red:panel.temp>45?C.orange:C.accent, label:"Temperatura", value:`${panel.temp}°C`, sub:panel.temp>55?"⚠ CRÍTICA":panel.temp>45?"Elevada":"Normal"},
            {icon:"bolt",  color:panel.bat>60?C.green:panel.bat>30?C.orange:C.red,    label:"Batería",     value:`${panel.bat}%`,   sub:panel.bat<30?"⚠ Baja":""},
          ].map(m=>(
            <div key={m.label} style={{background:"rgba(255,255,255,0.03)",border:`1px solid rgba(255,255,255,0.06)`,borderRadius:16,padding:"16px 18px",transition:"all 0.2s"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                <div style={{background:`${m.color}22`,padding:6,borderRadius:8}}><Icon name={m.icon} size={16} color={m.color}/></div>
                <span style={{color:C.muted,fontSize:10,textTransform:"uppercase",letterSpacing:0.5}}>{m.label}</span>
              </div>
              <div style={{color:C.text,fontWeight:700,fontSize:20,fontFamily:"monospace"}}>{m.value}</div>
              {m.sub&&<div style={{color:C.muted,fontSize:11,marginTop:3}}>{m.sub}</div>}
            </div>
          ))}
        </div>

        <div style={{background:"rgba(255,255,255,0.03)",border:`1px solid rgba(255,255,255,0.06)`,borderRadius:16,padding:"18px 20px",marginBottom:20}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
            <span style={{color:C.muted,fontSize:11,textTransform:"uppercase",letterSpacing:0.5}}>Eficiencia del panel</span>
            <span style={{color:panel.efic<60?C.red:panel.efic<85?C.orange:C.green,fontWeight:700,fontSize:16}}>{panel.efic}%</span>
          </div>
          <div style={{background:"rgba(0,0,0,0.4)",borderRadius:10,height:10,overflow:"hidden",boxShadow:"inset 0 2px 4px rgba(0,0,0,0.3)"}}>
            <div style={{height:"100%",borderRadius:10,width:`${panel.efic}%`,background:panel.efic<60?C.red:panel.efic<85?C.orange:`linear-gradient(90deg,${C.accent},${C.blue})`,transition:"width 1s cubic-bezier(0.4, 0, 0.2, 1)",boxShadow:`0 0 20px ${panel.efic<60?C.red:panel.efic<85?C.orange:C.accent}`}}/>
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.03)",border:`1px solid rgba(255,255,255,0.06)`,borderRadius:16,padding:"18px 20px",marginBottom:20}}>
          <div style={{color:C.muted,fontSize:11,textTransform:"uppercase",letterSpacing:0.5,marginBottom:12}}>Estado de Motores</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[{label:"Motor 1",sub:"Engranaje",val:panel.motor1},{label:"Motor 2",sub:"Anclaje",val:panel.motor2}].map(m=>(
              <div key={m.label} style={{background:"rgba(0,0,0,0.3)",borderRadius:12,padding:"14px 16px"}}>
                <div style={{color:C.muted,fontSize:11}}>{m.label}</div>
                <div style={{color:C.muted,fontSize:10,marginBottom:8}}>{m.sub}</div>
                <div style={{display:"inline-flex",alignItems:"center",gap:6,background:m.val==="OK"?"rgba(34,211,122,0.15)":m.val==="REVISION"?"rgba(251,140,0,0.15)":"rgba(255,77,109,0.15)",borderRadius:8,padding:"6px 10px",border:`1px solid ${m.val==="OK"?C.green:m.val==="REVISION"?C.orange:C.red}33`}}>
                  <span style={{color:m.val==="OK"?C.green:m.val==="REVISION"?C.orange:C.red,fontSize:12,fontWeight:700}}>
                    {m.val==="OK"?"✓ OK":m.val==="REVISION"?"⚠ Revisión":"✖ Fallo"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={()=>{onMantener(panel.id);onClose();}} className="btn-primary" style={{width:"100%",padding:"16px 0",borderRadius:16,border:"none",color:"#fff",fontWeight:700,fontSize:15,cursor:"pointer",letterSpacing:0.3,boxShadow:"0 4px 20px rgba(0,229,199,0.3)"}}>
          {panel.estado==="operativo"?"📋 Programar Inspección":"🔧 Registrar Mantención"}
        </button>
      </div>
    </div>
  );
};

// ─── Pantalla Paneles ────────────────────────────────────────────────────────
const PanelesScreen = ()=>{
  const [paneles,setPaneles] = useState(PANELES);
  const [sel,setSel] = useState(null);
  const [vista,setVista] = useState("mapa");
  const [filtro,setFiltro] = useState("todos");

  const stats={
    ok:paneles.filter(p=>p.estado==="operativo").length,
    mant:paneles.filter(p=>p.estado==="mantenimiento").length,
    fallo:paneles.filter(p=>p.estado==="fallo").length,
    kwTotal:paneles.reduce((a,p)=>a+p.watts,0),
    aguaTotal:paneles.reduce((a,p)=>a+p.agua,0),
  };

  const marcar = id => setPaneles(prev=>prev.map(p=>p.id===id?{...p,estado:"mantenimiento",alerta:"Orden de mantención registrada."}:p));
  const filtrados = paneles.filter(p=>filtro==="todos"?true:filtro==="alertas"?p.estado!=="operativo":p.estado===filtro);

  return (
    <div style={{padding:"0 18px 18px"}} className="screen-fade">
      <div style={{textAlign:"center",marginBottom:28}}>
        <div style={{color:C.text,fontSize:28,fontWeight:800,letterSpacing:-0.5,background:`linear-gradient(135deg, ${C.text}, ${C.accent})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Monitoreo de Paneles</div>
        <div style={{color:C.muted,fontSize:13,marginTop:6}}>12 módulos rotatorios · Valle de Casablanca</div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:20}}>
        {[{l:"Operativos",v:stats.ok,c:C.green},{l:"Mantención",v:stats.mant,c:C.orange},{l:"Fallo",v:stats.fallo,c:C.red},{l:"kWh hoy",v:(stats.kwTotal/1000).toFixed(1),c:C.gold}].map(k=>(
          <div key={k.l} className="glass-card" style={{borderRadius:18,padding:"16px 8px",textAlign:"center"}}>
            <div style={{color:k.c,fontSize:24,fontWeight:800,fontFamily:"monospace",textShadow:`0 0 20px ${k.c}40`}}><AnimatedCounter value={k.v}/></div>
            <div style={{color:C.muted,fontSize:10,lineHeight:1.2,marginTop:4}}>{k.l}</div>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{borderRadius:18,padding:"18px 22px",marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center",background:"linear-gradient(135deg, rgba(59,158,255,0.1), rgba(0,229,199,0.05))"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{background:`${C.blue}22`,padding:10,borderRadius:12,boxShadow:`0 0 20px ${C.blue}30`}}><Icon name="droplet" size={20} color={C.blue}/></div>
          <span style={{color:C.muted,fontSize:12}}>Agua total captada hoy</span>
        </div>
        <span style={{color:C.text,fontWeight:700,fontFamily:"monospace",fontSize:20}}><AnimatedCounter value={stats.aguaTotal} suffix=" L"/></span>
      </div>

      <div style={{display:"flex",background:"rgba(255,255,255,0.03)",borderRadius:16,padding:5,marginBottom:20,gap:5,border:`1px solid rgba(255,255,255,0.06)`}}>
        {[["mapa","🗺  Mapa"],["lista","☀️  Lista"]].map(([v,lb])=>(
          <button key={v} onClick={()=>setVista(v)} style={{flex:1,padding:"12px 0",borderRadius:12,border:"none",cursor:"pointer",background:vista===v?"linear-gradient(135deg, rgba(0,229,199,0.25), rgba(59,158,255,0.25))":"transparent",color:vista===v?C.accent:C.muted,fontWeight:vista===v?700:500,fontSize:13,transition:"all 0.3s",boxShadow:vista===v?"0 4px 15px rgba(0,229,199,0.2)":"none"}}>
            {lb}
          </button>
        ))}
      </div>

      {vista==="mapa"&&(
        <>
          <MapaViñedo paneles={paneles} selected={sel} onSelect={setSel}/>
          {sel?(
            <div className="glass-card" style={{borderLeft:`5px solid ${sc(sel.estado)}`,borderRadius:18,padding:"18px 20px",marginTop:18,display:"flex",gap:16,alignItems:"center",background:`linear-gradient(135deg, ${sc(sel.estado)}10, transparent)`}}>
              <div style={{width:50,height:50,borderRadius:14,background:`${sc(sel.estado)}22`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:`0 0 20px ${sc(sel.estado)}30`}}>
                <Icon name="solar" size={26} color={sc(sel.estado)}/>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{color:C.text,fontWeight:700,fontSize:16}}>{sel.nombre}</div>
                <div style={{color:C.muted,fontSize:12,marginTop:3}}>⚡ {sel.watts}W · 💧 {sel.agua}L · {sel.efic}% efic</div>
              </div>
              <button onClick={()=>document.getElementById("btnModal").click()} className="btn-primary" style={{border:"none",borderRadius:12,padding:"10px 18px",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",flexShrink:0,boxShadow:"0 4px 15px rgba(0,229,199,0.3)"}}>
                Detalle
              </button>
            </div>
          ):(
            <div style={{textAlign:"center",color:C.muted,fontSize:14,marginTop:18,padding:"20px 0"}}>Toca un panel en el mapa para ver su estado</div>
          )}
          <button id="btnModal" style={{display:"none"}} onClick={()=>{}}/>

          {paneles.filter(p=>p.estado!=="operativo").length>0&&(
            <div style={{marginTop:24}}>
              <div style={{color:C.muted,fontSize:11,textTransform:"uppercase",letterSpacing:1,marginBottom:12,fontWeight:600}}>⚠ Alertas Activas</div>
              {paneles.filter(p=>p.estado!=="operativo").map(p=>(
                <div key={p.id} onClick={()=>setSel(p)} className="glass-card" style={{borderLeft:`5px solid ${sc(p.estado)}`,borderRadius:16,padding:"16px 18px",marginBottom:10,cursor:"pointer",display:"flex",gap:14,alignItems:"center"}}>
                  <div style={{background:`${sc(p.estado)}22`,borderRadius:12,padding:10,flexShrink:0,boxShadow:`0 0 15px ${sc(p.estado)}30`}}><Icon name="warning" size={18} color={sc(p.estado)}/></div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{color:C.text,fontSize:14,fontWeight:700}}>{p.nombre} · <span style={{color:sc(p.estado),fontSize:12}}>{sl(p.estado)}</span></div>
                    <div style={{color:C.muted,fontSize:12,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",marginTop:3}}>{p.alerta}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {vista==="lista"&&(
        <>
          <div style={{display:"flex",gap:10,marginBottom:18,overflowX:"auto",paddingBottom:6}}>
            {[["todos","Todos"],["operativo","Operativos"],["mantenimiento","Mantención"],["fallo","Fallos"]].map(([v,l])=>(
              <button key={v} onClick={()=>setFiltro(v)} style={{flexShrink:0,padding:"8px 16px",borderRadius:24,border:`1px solid ${filtro===v?C.accent:"rgba(255,255,255,0.08)"}`,background:filtro===v?"rgba(0,229,199,0.2)":"rgba(255,255,255,0.03)",color:filtro===v?C.accent:C.muted,fontSize:12,fontWeight:filtro===v?600:400,cursor:"pointer",transition:"all 0.2s",boxShadow:filtro===v?"0 4px 15px rgba(0,229,199,0.2)":"none"}}>
                {l}
              </button>
            ))}
          </div>
          {filtrados.map(p=>(
            <div key={p.id} onClick={()=>setSel(p)} className="glass-card" style={{borderRadius:18,padding:"18px 20px",marginBottom:12,cursor:"pointer"}}>
              <div style={{display:"flex",alignItems:"center",gap:14}}>
                <div style={{width:50,height:50,borderRadius:14,background:`${sc(p.estado)}15`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,position:"relative",boxShadow:`0 0 20px ${sc(p.estado)}20`}}>
                  <Icon name="solar" size={26} color={sc(p.estado)}/>
                  {p.estado!=="operativo"&&<div style={{position:"absolute",top:-5,right:-5,width:16,height:16,borderRadius:"50%",background:sc(p.estado),display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 0 12px ${sc(p.estado)}`}}><span style={{color:"#fff",fontSize:10,fontWeight:"bold"}}>!</span></div>}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{color:C.text,fontWeight:700,fontSize:15}}>{p.nombre}</span>
                    <span style={{color:sc(p.estado),fontSize:11,fontWeight:600,background:`${sc(p.estado)}22`,borderRadius:8,padding:"4px 10px",flexShrink:0,border:`1px solid ${sc(p.estado)}33`}}>{sl(p.estado)}</span>
                  </div>
                  <div style={{display:"flex",gap:14,marginTop:8}}>
                    <span style={{color:C.gold,fontSize:13,fontFamily:"monospace"}}>⚡ {p.watts}W</span>
                    <span style={{color:C.blue,fontSize:13,fontFamily:"monospace"}}>💧 {p.agua}L</span>
                    <span style={{color:p.efic<60?C.red:p.efic<85?C.orange:C.green,fontSize:13}}>{p.efic}%</span>
                  </div>
                </div>
              </div>
              {p.alerta&&(
                <div style={{marginTop:12,background:"rgba(255,77,109,0.08)",borderRadius:12,padding:"10px 14px",display:"flex",gap:10,alignItems:"flex-start",border:`1px solid rgba(255,77,109,0.2)`}}>
                  <Icon name="warning" size={16} color={C.red}/>
                  <span style={{color:"#ffaaaa",fontSize:12,lineHeight:1.5}}>{p.alerta}</span>
                </div>
              )}
            </div>
          ))}
        </>
      )}
      {sel&&<PanelModal panel={sel} onClose={()=>setSel(null)} onMantener={id=>{marcar(id);setSel(null);}}/>}
    </div>
  );
};

// ─── Reporte ─────────────────────────────────────────────────────────────────
const DC = ({icon,iconColor,label,value,unit,sublabel,alert})=>(
  <div className="glass-card" style={{borderRadius:18,padding:"18px 22px",display:"flex",alignItems:"center",gap:16,marginBottom:12,border:alert?"1px solid rgba(34, 211, 122, 0.4)":"",background:alert?"rgba(34,211,122,0.1)":"linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))"}}>
    <div style={{background:alert?"rgba(34,211,122,0.2)":`${iconColor}22`,borderRadius:14,padding:12,flexShrink:0,boxShadow:alert?`0 0 20px rgba(34,211,122,0.4)`:`0 0 20px ${iconColor}30`}}>
      {alert?<Icon name="warning" size={24} color="#fbbf24"/>:<Icon name={icon} size={24} color={iconColor}/>}
    </div>
    <div style={{flex:1}}>
      <div style={{color:C.muted,fontSize:11,fontFamily:"monospace",letterSpacing:1.5,textTransform:"uppercase"}}>{label}</div>
      <div style={{color:alert?C.green:C.text,fontSize:24,fontWeight:700,fontFamily:"monospace",marginTop:4}}>
        <AnimatedCounter value={parseFloat(value)} suffix={unit}/>
      </div>
      {sublabel&&<div style={{color:C.muted,fontSize:11,marginTop:4}}>{sublabel}</div>}
    </div>
    {alert&&<div style={{background:C.green,color:"#fff",fontSize:11,fontWeight:700,borderRadius:10,padding:"6px 12px",boxShadow:"0 4px 15px rgba(34,211,122,0.3)"}}>✓ CERO</div>}
  </div>
);

const ReporteScreen = ({data})=>(
  <div style={{padding:"0 18px 18px"}} className="screen-fade">
    <div style={{textAlign:"center",marginBottom:32}}>
      <div style={{color:C.text,fontSize:36,fontWeight:800,letterSpacing:-1,background:`linear-gradient(135deg, ${C.accent}, ${C.blue}, ${C.purple})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",textShadow:"0 0 40px rgba(0,229,199,0.3)"}}>AquaVid</div>
      <div style={{color:C.accent,fontSize:13,letterSpacing:4,textTransform:"uppercase",marginTop:8,fontWeight:700,textShadow:"0 0 20px rgba(0,229,199,0.5)"}}>Reporte Diario</div>
      <div style={{color:C.muted,fontSize:12,marginTop:8}}>Actualizado: {data.timestamp}</div>
    </div>
    
    <div className="glass-card" style={{borderRadius:24,padding:28,marginBottom:16,background:"linear-gradient(135deg, rgba(59,158,255,0.15), rgba(0,229,199,0.1))",textAlign:"center"}}>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20,justifyContent:"center"}}>
        <div style={{background:`${C.blue}22`,padding:10,borderRadius:12,boxShadow:`0 0 20px ${C.blue}30`}}><Icon name="pool" size={24} color={C.blue}/></div>
        <span style={{color:C.muted,fontSize:13,textTransform:"uppercase",letterSpacing:2,fontWeight:600}}>Nivel de Piscina</span>
      </div>
      <CircularProgress 
        percentage={data.piscina_pct} 
        size={160} 
        strokeWidth={12}
        color={C.blue}
        sublabel={`${data.piscina_l.toLocaleString()} L`}
      />
    </div>

    <DC icon="droplet" iconColor={C.blue} label="Niebla" value={data.niebla} unit=" L"/>
    <DC icon="snowflake" iconColor="#93c5fd" label="Rocío" value={data.rocio} unit=" L"/>
    <DC icon="bolt" iconColor={C.gold} label="Solar" value={data.solar} unit=" kWh"/>
    <DC icon="leaf" iconColor={C.green} label={`Riego (Sectores ${data.riego_sectores})`} value={data.riego_l} unit=" L"/>
    <DC alert label="Extracción Acuífero" value={data.acuifero_l} unit=" Litros" sublabel="Hoy · AquaCasablanca activo"/>
    
    <div className="glass-card" style={{borderRadius:24,padding:24,marginTop:16,background:"linear-gradient(135deg, rgba(0,229,199,0.1), rgba(59,158,255,0.1))",border:`1px solid rgba(0,229,199,0.2)`}}>
      <div style={{color:C.accent,fontSize:13,fontWeight:700,letterSpacing:2,marginBottom:16,textTransform:"uppercase",textShadow:"0 0 20px rgba(0,229,199,0.5)"}}>⚡ Estado del Sistema</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        {[{l:"Fase IA",v:"Fase 3 · Autónoma"},{l:"Drone",v:"● Conectado"},{l:"Paneles OK",v:"9 / 12"},{l:"Acuífero",v:"Sin extracción"}].map(({l,v})=>(
          <div key={l} style={{background:"rgba(0,0,0,0.3)",padding:"14px 16px",borderRadius:14,border:`1px solid rgba(255,255,255,0.05)`}}>
            <div style={{color:C.muted,fontSize:10,textTransform:"uppercase",letterSpacing:1}}>{l}</div>
            <div style={{color:C.text,fontSize:14,fontWeight:600,marginTop:6}}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── Drone ───────────────────────────────────────────────────────────────────
const DroneScreen = ()=>{
  const [status,setStatus]=useState("conectado");
  const [log,setLog]=useState([{time:"10:42",msg:"Inicio misión de escaneo"},{time:"10:51",msg:"Anomalía riego Sector 7, fila 12"},{time:"10:58",msg:"Imagen térmica capturada"},{time:"11:03",msg:"IA procesó imagen — estrés hídrico bajo"}]);
  const [scanning,setScanning]=useState(false);
  const start=()=>{
    setScanning(true);setStatus("en_vuelo");
    ["Despegando...","Altitud 45m","Escaneando paneles solares...","Temp crítica en P-06: 61°C","Enviando a AquaVid IA...","Misión completa — regresando"].forEach((msg,i)=>{
      setTimeout(()=>{
        setLog(p=>[...p,{time:new Date().toLocaleTimeString("es-CL",{hour:"2-digit",minute:"2-digit"}),msg}]);
        if(i===5){setScanning(false);setStatus("conectado");}
      },(i+1)*1300);
    });
  };
  return (
    <div style={{padding:"0 18px 18px"}} className="screen-fade">
      <div style={{textAlign:"center",marginBottom:24}}>
        <div style={{color:C.text,fontSize:28,fontWeight:800,background:`linear-gradient(135deg, ${C.text}, ${C.accent})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Control de Drone</div>
        <div style={{color:C.muted,fontSize:13,marginTop:6}}>DJI Agras T40 · AquaCasablanca</div>
      </div>
      <div className="glass-card" style={{borderRadius:24,padding:24,marginBottom:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{background:`${status==="conectado"?C.accent:C.gold}22`,padding:12,borderRadius:14,boxShadow:`0 0 25px ${status==="conectado"?C.accent:C.gold}40`}}>
              <Icon name="drone" size={30} color={status==="conectado"?C.accent:C.gold}/>
            </div>
            <div>
              <div style={{color:C.text,fontWeight:700,fontSize:17}}>Drone Agrícola</div>
              <div style={{color:status==="conectado"?C.accent:C.gold,fontSize:13,marginTop:3}}>{status==="conectado"?"● Conectado · En Base":"● En Vuelo · Misión Activa"}</div>
            </div>
          </div>
          <div style={{textAlign:"right",background:"rgba(245, 197, 24, 0.15)",padding:"8px 14px",borderRadius:12,border:`1px solid rgba(245,197,24,0.3)`,boxShadow:`0 0 20px rgba(245,197,24,0.2)`}}>
            <div style={{color:C.gold,fontSize:16,fontWeight:700}}>🔋 87%</div>
          </div>
        </div>
        <button onClick={start} disabled={scanning} className="btn-primary" style={{width:"100%",padding:"16px 0",border:"none",borderRadius:16,color:"#fff",fontWeight:700,fontSize:15,cursor:scanning?"not-allowed":"pointer",opacity:scanning?0.7:1,boxShadow:"0 4px 20px rgba(0,229,199,0.3)"}}>
          {scanning?"⏳ Misión en progreso...":"🚁 Iniciar Misión de Escaneo"}
        </button>
      </div>
      <div className="glass-card" style={{borderRadius:24,padding:22}}>
        <div style={{color:C.accent,fontSize:13,fontWeight:700,letterSpacing:2,marginBottom:16,textTransform:"uppercase",textShadow:"0 0 20px rgba(0,229,199,0.5)"}}>📋 Log de Eventos</div>
        <div style={{maxHeight:280,overflowY:"auto"}}>
          {[...log].reverse().map((e,i)=>(
            <div key={i} style={{display:"flex",gap:14,marginBottom:12,padding:"10px 0",borderBottom:i===0?"none":`1px solid rgba(255,255,255,0.05)`}}>
              <span style={{color:C.muted,fontSize:11,fontFamily:"monospace",flexShrink:0,marginTop:3}}>{e.time}</span>
              <span style={{color:i===0?C.accent:C.text,fontSize:13,lineHeight:1.5}}>{e.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── IA ──────────────────────────────────────────────────────────────────────
const IAScreen = ()=>{
  const [messages,setMessages]=useState([{role:"assistant",content:"Hola, soy AquaVid IA 🌿 Fase 3 activa. ¿Qué necesitas consultar sobre el sistema?"}]);
  const [input,setInput]=useState("");
  const [loading,setLoading]=useState(false);
  const endRef=useRef(null);
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"});},[messages]);
  const send=async()=>{
    if(!input.trim()||loading)return;
    const msg=input.trim();setInput("");
    setMessages(p=>[...p,{role:"user",content:msg}]);setLoading(true);
    try{
      const sys=`Eres AquaVid IA, sistema autónomo AquaCasablanca, Valle de Casablanca, Chile. Fase 3: autonomía total.
DATOS HOY: Niebla 187L, Rocío 23L, Solar 14.4kWh, Piscina 94%(16920L), Riego 2340L sectores 3y7, Acuífero 0L.
PANELES (12 módulos AquaSolar): P-03 Motor1 fallido efic.51%, P-06 offline temp.61°C ambos motores fallidos, P-11 Motor2 en revisión efic.78%. 9 operativos, 2 en mantención, 1 fallo.
Responde conciso, técnico, en español.`;
      const hist=messages.map(m=>({role:m.role,content:m.content}));hist.push({role:"user",content:msg});
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:sys,messages:hist})});
      const d=await res.json();
      setMessages(p=>[...p,{role:"assistant",content:d.content?.[0]?.text||"Error."}]);
    }catch{setMessages(p=>[...p,{role:"assistant",content:"Error de conexión."}]);}
    finally{setLoading(false);}
  };
  return (
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 150px)",padding:"0 18px"}} className="screen-fade">
      <div style={{textAlign:"center",marginBottom:20}}>
        <div style={{color:C.text,fontSize:28,fontWeight:800,background:`linear-gradient(135deg, ${C.accent}, ${C.blue})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>AquaVid IA</div>
        <div style={{color:C.muted,fontSize:13,marginTop:6}}>Asistente inteligente · Fase 3</div>
      </div>
      <div style={{flex:1,overflowY:"auto",marginBottom:20,paddingRight:4}}>
        {messages.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",marginBottom:16}}>
            {m.role==="assistant"&&<div style={{width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${C.accent},${C.blue})`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginRight:12,marginTop:2,boxShadow:`0 4px 15px rgba(0,229,199,0.4)`}}><Icon name="robot" size={18} color="#fff"/></div>}
            <div style={{background:m.role==="user"?"linear-gradient(135deg, rgba(0,229,199,0.25), rgba(59,158,255,0.25))":"rgba(255,255,255,0.05)",border:`1px solid ${m.role==="user"?"rgba(0,229,199,0.4)":"rgba(255,255,255,0.08)"}`,borderRadius:m.role==="user"?"20px 20px 6px 20px":"20px 20px 20px 6px",padding:"14px 18px",maxWidth:"80%",color:C.text,fontSize:14,lineHeight:1.6,backdropFilter:"blur(10px)",boxShadow:m.role==="user"?"0 4px 20px rgba(0,229,199,0.2)":"0 4px 20px rgba(0,0,0,0.2)"}}>
              {m.content}
            </div>
          </div>
        ))}
        {loading&&<div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
          <div style={{width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${C.accent},${C.blue})`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 15px rgba(0,229,199,0.4)`}}><Icon name="robot" size={18} color="#fff"/></div>
          <div style={{background:"rgba(255,255,255,0.05)",border:`1px solid rgba(255,255,255,0.08)`,borderRadius:"20px 20px 20px 6px",padding:"16px 20px",boxShadow:"0 4px 20px rgba(0,0,0,0.2)"}}>
            <div style={{display:"flex",gap:6}}>{[0,1,2].map(j=><div key={j} style={{width:8,height:8,borderRadius:"50%",background:C.accent,animation:`pulse 1s ease-in-out ${j*0.2}s infinite alternate`,boxShadow:"0 0 10px rgba(0,229,199,0.8)"}}/>)}</div>
          </div>
        </div>}
        <div ref={endRef}/>
      </div>
      <div style={{display:"flex",gap:12,paddingBottom:10}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Consulta al sistema AquaVid..." style={{flex:1,background:"rgba(255,255,255,0.05)",border:`1px solid rgba(255,255,255,0.1)`,borderRadius:16,padding:"16px 18px",color:C.text,fontSize:14,outline:"none",transition:"all 0.3s",boxShadow:"0 4px 15px rgba(0,0,0,0.2)"}} onFocus={e=>{e.target.style.borderColor=C.accent;e.target.style.boxShadow="0 4px 20px rgba(0,229,199,0.2)"}} onBlur={e=>{e.target.style.borderColor="rgba(255,255,255,0.1)";e.target.style.boxShadow="0 4px 15px rgba(0,0,0,0.2)"}}/>
        <button onClick={send} disabled={loading||!input.trim()} className="btn-primary" style={{width:54,height:54,borderRadius:16,border:"none",cursor:loading||!input.trim()?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,opacity:loading||!input.trim()?0.5:1,boxShadow:"0 4px 20px rgba(0,229,199,0.3)"}}>
          <Icon name="send" size={22} color="#fff"/>
        </button>
      </div>
    </div>
  );
};

// ─── Notificaciones ──────────────────────────────────────────────────────────
const NotifScreen = ()=>{
  const [notifs,setNotifs]=useState([
    {id:1,type:"danger",icon:"solar",title:"Panel P-06 offline",body:"Fallo crítico: ambos motores sin respuesta. Temperatura 61°C.",time:"Hace 45 min",read:false},
    {id:2,type:"warning",icon:"wrench",title:"Panel P-03 — eficiencia al 51%",body:"Motor 1 fallido. Programar mantención urgente.",time:"Hace 1h",read:false},
    {id:3,type:"warning",icon:"wrench",title:"Panel P-11 — Motor 2 en revisión",body:"Mantención preventiva requerida en 3 días.",time:"Hace 2h",read:false},
    {id:4,type:"success",icon:"leaf",title:"Riego completado",body:"Sectores 3 y 7 — 2.340 L. Acuífero: 0 L extraídos.",time:"Hace 3h",read:true},
    {id:5,type:"info",icon:"bolt",title:"Energía autosuficiente",body:"14.4 kWh generados. Excedente: 2.1 kWh en baterías.",time:"Hace 4h",read:true},
    {id:6,type:"drone",icon:"drone",title:"Drone: misión completada",body:"Escaneo multispectral Sector 3. Sin anomalías de riego.",time:"Ayer",read:true},
  ]);
  const col={success:C.green,info:C.blue,warning:C.orange,drone:C.accent,danger:C.red};
  const unread=notifs.filter(n=>!n.read).length;
  return (
    <div style={{padding:"0 18px 18px"}} className="screen-fade">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <div>
          <div style={{color:C.text,fontSize:28,fontWeight:800,background:`linear-gradient(135deg, ${C.text}, ${C.accent})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Notificaciones</div>
          {unread>0&&<div style={{color:C.accent,fontSize:13,marginTop:6,fontWeight:600}}>{unread} sin leer</div>}
        </div>
        {unread>0&&<button onClick={()=>setNotifs(p=>p.map(n=>({...n,read:true})))} style={{background:"rgba(0,229,199,0.15)",border:`1px solid rgba(0,229,199,0.4)`,color:C.accent,fontSize:12,borderRadius:12,padding:"8px 16px",cursor:"pointer",fontWeight:600,boxShadow:"0 4px 15px rgba(0,229,199,0.2)",transition:"all 0.2s"}}>Leer todas</button>}
      </div>
      {notifs.map(n=>(
        <div key={n.id} onClick={()=>setNotifs(p=>p.map(x=>x.id===n.id?{...x,read:true}:x))} className="glass-card" style={{borderLeft:`5px solid ${col[n.type]}`,borderRadius:18,padding:"18px 20px",marginBottom:12,cursor:"pointer",opacity:n.read?0.6:1,background:n.read?"rgba(255,255,255,0.03)":"linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03))"}}>
          <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
            <div style={{background:`${col[n.type]}22`,borderRadius:12,padding:10,flexShrink:0,boxShadow:`0 0 20px ${col[n.type]}30`}}><Icon name={n.icon} size={20} color={col[n.type]}/></div>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{color:C.text,fontSize:15,fontWeight:700}}>{n.title}</span>
                {!n.read&&<span style={{width:10,height:10,borderRadius:"50%",background:col[n.type],display:"block",flexShrink:0,boxShadow:`0 0 12px ${col[n.type]}`,animation:"pulse 2s infinite"}}/>}
              </div>
              <div style={{color:C.muted,fontSize:13,marginTop:6,lineHeight:1.6}}>{n.body}</div>
              <div style={{color:C.muted,fontSize:11,marginTop:8}}>{n.time}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ─── APP PRINCIPAL ───────────────────────────────────────────────────────────
export default function AquaVidApp(){
  const [tab,setTab]=useState("reporte");
  const [data,setData]=useState(initialData);
  useEffect(()=>{
    const iv=setInterval(()=>{
      setData(p=>({...p,niebla:Math.max(150,p.niebla+(Math.random()>0.5?1:-1)),solar:parseFloat((p.solar+(Math.random()*0.1-0.05)).toFixed(1)),timestamp:new Date().toLocaleTimeString("es-CL",{hour:"2-digit",minute:"2-digit"})}));
    },8000);
    return ()=>clearInterval(iv);
  },[]);

  const tabs=[{id:"reporte",icon:"home",label:"Reporte"},{id:"paneles",icon:"solar",label:"Paneles"},{id:"drone",icon:"drone",label:"Drone"},{id:"ia",icon:"robot",label:"IA"},{id:"notif",icon:"bell",label:"Alertas"}];

  return (
    <div style={{background:`radial-gradient(circle at 50% 0%, #112240 0%, ${C.bg} 60%)`,minHeight:"100vh",maxWidth:430,margin:"0 auto",fontFamily:"'Inter','DM Sans','Segoe UI',sans-serif",color:C.text,position:"relative",overflow:"hidden"}}>
      <AnimatedBackground />
      
      <style>{`
        @keyframes pulse { from { opacity: .3; transform: scale(0.95); } to { opacity: 1; transform: scale(1.05); } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseGlow { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.8; } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-30px); } }
        @keyframes particleFloat { 0% { transform: translateY(100vh) translateX(0); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateY(-100vh) translateX(50px); opacity: 0; } }
        @keyframes gradientMove { 0%, 100% { transform: translate(0, 0) rotate(0deg); } 33% { transform: translate(30px, -30px) rotate(120deg); } 66% { transform: translate(-20px, 20px) rotate(240deg); } }
        
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        
        .glass-card {
          background: rgba(15, 25, 45, 0.5);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .glass-card:hover {
          border-color: rgba(0, 229, 199, 0.2);
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 12px 48px rgba(0, 229, 199, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #00e5c7, #3b9eff);
          box-shadow: 0 4px 20px rgba(0, 229, 199, 0.3);
          transition: all 0.2s ease;
        }
        .btn-primary:hover {
          transform: scale(1.03);
          box-shadow: 0 6px 25px rgba(0, 229, 199, 0.4);
        }
        .btn-primary:active { transform: scale(0.98); }
        
        .screen-fade { 
          opacity: 0;
          animation: fadeIn 0.6s ease-out forwards;
        }
        .pulse-alert { animation: pulseGlow 2s infinite ease-in-out; }
        
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0, 229, 199, 0.3); border-radius: 10px; }
        input::placeholder { color: #64748b; }
      `}</style>

      {/* Header */}
      <div style={{background:"rgba(10, 22, 40, 0.8)",backdropFilter:"blur(20px)",borderBottom:`1px solid rgba(255,255,255,0.06)`,padding:"18px 22px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:10,boxShadow:"0 4px 30px rgba(0,0,0,0.3)"}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:44,height:44,borderRadius:14,background:`linear-gradient(135deg,${C.accent},${C.blue})`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 20px rgba(0, 229, 199, 0.4)"}}>
            <Icon name="droplet" size={22} color="#fff"/>
          </div>
          <div>
            <div style={{fontWeight:800,fontSize:20,letterSpacing:-0.5}}>AquaVid</div>
            <div style={{fontSize:11,color:C.muted,marginTop:2}}>Valle de Casablanca · 2026</div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{background:"rgba(255, 77, 109, 0.15)",borderRadius:12,padding:"6px 10px",display:"flex",alignItems:"center",gap:6,border:`1px solid rgba(255,77,109,0.3)`}}>
            <span style={{color:C.red,fontSize:12,fontWeight:700}}>3</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8,background:"rgba(34, 211, 122, 0.15)",padding:"6px 12px",borderRadius:12,border:`1px solid rgba(34,211,122,0.3)`}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:C.green,boxShadow:`0 0 10px ${C.green}`,animation:"pulse 2s infinite"}}/>
            <span style={{color:C.green,fontSize:11,fontWeight:700}}>ACTIVO</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{paddingTop:22,paddingBottom:110,overflowY:"auto",position:"relative",zIndex:1}}>
        {tab==="reporte"&&<ReporteScreen data={data}/>}
        {tab==="paneles"&&<PanelesScreen/>}
        {tab==="drone"&&<DroneScreen/>}
        {tab==="ia"&&<IAScreen/>}
        {tab==="notif"&&<NotifScreen/>}
      </div>

      {/* Nav Flotante */}
      <div style={{
        position:"fixed",bottom:20,left:"50%",transform:"translateX(-50%)",
        width:"calc(100% - 40px)",maxWidth:390,
        background:"rgba(15, 25, 45, 0.9)",backdropFilter:"blur(24px)",
        border:`1px solid rgba(255,255,255,0.1)`,borderRadius:28,
        display:"flex",justifyContent:"space-around",padding:"12px 10px",
        boxShadow:"0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,229,199,0.1)",zIndex:20
      }}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{
            background:"none",border:"none",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",gap:5,
            padding:"8px 14px",borderRadius:20,
            color:tab===t.id?C.accent:C.muted,
            position:"relative",transition:"all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            ...(tab===t.id && {background:"rgba(0, 229, 199, 0.15)",transform:"scale(1.05)"})
          }}>
            <Icon name={t.icon} size={24} color={tab===t.id?C.accent:C.muted}/>
            <span style={{fontSize:10,fontWeight:tab===t.id?700:500}}>{t.label}</span>
            {tab===t.id&&<div style={{position:"absolute",bottom:0,width:20,height:3,borderRadius:2,background:C.accent,boxShadow:`0 0 12px ${C.accent}`}}/>}
            {(t.id==="paneles"||t.id==="notif")&&<div style={{position:"absolute",top:4,right:10,background:C.red,borderRadius:"50%",width:9,height:9,boxShadow:`0 0 10px ${C.red}`}}/>}
          </button>
        ))}
      </div>
    </div>
  );
}