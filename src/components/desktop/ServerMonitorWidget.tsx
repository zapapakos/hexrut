"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowDownUp, Cpu, Gauge, HardDrive, Radio, Thermometer } from "lucide-react";

type Metrics = { cpu:number; ram:number; gpu:number; storage:number; temp:number; down:number; up:number; history:number[] };

export default function ServerMonitorWidget({onOpen}:{onOpen:()=>void}) {
  const [metrics,setMetrics]=useState<Metrics>({
    cpu:24,ram:48,gpu:19,storage:61,temp:42,down:38,up:12,
    history:[22,28,24,36,31,40,33,29,43,35,27,24]
  });

  useEffect(()=>{
    const timer=window.setInterval(()=>{
      setMetrics(old=>{
        const cpu=Math.max(5,Math.min(88,old.cpu+Math.round(Math.random()*14-7)));
        return {
          cpu,
          ram:Math.max(32,Math.min(78,old.ram+Math.round(Math.random()*4-2))),
          gpu:Math.max(4,Math.min(76,old.gpu+Math.round(Math.random()*12-6))),
          storage:old.storage,
          temp:Math.max(35,Math.min(67,old.temp+Math.round(Math.random()*4-2))),
          down:Math.max(4,Math.min(95,old.down+Math.round(Math.random()*16-8))),
          up:Math.max(2,Math.min(60,old.up+Math.round(Math.random()*8-4))),
          history:[...old.history.slice(-17),cpu]
        };
      });
    },1600);
    return ()=>window.clearInterval(timer);
  },[]);

  const items=[
    {label:"CPU",value:metrics.cpu,unit:"%",icon:Cpu,color:"blue"},
    {label:"RAM",value:metrics.ram,unit:"%",icon:Activity,color:"violet"},
    {label:"GPU",value:metrics.gpu,unit:"%",icon:Gauge,color:"cyan"},
    {label:"SSD",value:metrics.storage,unit:"%",icon:HardDrive,color:"amber"}
  ];

  return <aside className="server-side-panel">
    <div className="server-side-head">
      <div className="server-side-title">
        <span className="server-side-icon"><Activity size={17}/></span>
        <div><span className="eyebrow">SYSTEM OVERVIEW</span><h2>Server Monitor</h2></div>
      </div>
      <span className="server-sim-badge"><i/> SIMULATED</span>
    </div>

    <div className="server-side-status"><span className="server-side-pulse"/> SYSTEM ONLINE <span>DEMO MODE</span></div>

    <div className="server-side-metrics">
      {items.map(item=>{
        const Icon=item.icon;
        return <div className="server-side-metric" key={item.label}>
          <div className="server-side-metric-head">
            <span><Icon size={14}/>{item.label}</span>
            <strong>{item.value}<small>{item.unit}</small></strong>
          </div>
          <div className={"server-side-track tone-"+item.color}><i style={{width:item.value+"%"}}/></div>
        </div>;
      })}
    </div>

    <div className="server-side-chart-wrap">
      <div className="server-side-chart-head"><span>CPU ACTIVITY</span><b>LIVE GRAPH</b></div>
      <div className="server-side-chart">{metrics.history.map((value,index)=><i key={index} style={{height:value+"%"}}/>)}</div>
      <div className="server-side-axis"><span>LAST 30 SEC</span><span>NOW</span></div>
    </div>

    <div className="server-side-readings">
      <div><span><Thermometer size={14}/> Temperature</span><strong>{metrics.temp}°C</strong></div>
      <div><span><ArrowDownUp size={14}/> Network</span><strong>{metrics.down}/{metrics.up} Mbps</strong></div>
      <div><span><Radio size={14}/> Telemetry</span><strong className="server-side-ready">ACTIVE</strong></div>
    </div>

    <div className="server-side-disclaimer">VISUAL SIMULATION ONLY · NOT REAL HARDWARE DATA</div>
    <button className="server-side-open" onClick={onOpen}>Open full monitor <span>↗</span></button>
  </aside>;
}
