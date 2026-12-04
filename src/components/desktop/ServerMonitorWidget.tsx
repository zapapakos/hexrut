"use client";

import { useEffect, useState } from "react";
import {
  Activity, ArrowDownUp, Cpu, Fan, Gauge, HardDrive, MemoryStick,
  Monitor, Radio, Thermometer, CircuitBoard, Droplets, Zap
} from "lucide-react";

type Metrics = {
  cpu:number; ram:number; gpu:number; storage:number;
  cpuTemp:number; gpuTemp:number; gpuHotspot:number; vram:number;
  down:number; up:number; fanRPM:number; pumpRPM:number; history:number[];
};

export default function ServerMonitorWidget({onOpen}:{onOpen:()=>void}) {
  const [metrics,setMetrics]=useState<Metrics>({
    cpu:24,ram:42,gpu:37,storage:61,
    cpuTemp:63,gpuTemp:54,gpuHotspot:66,vram:18.4,
    down:38,up:12,fanRPM:1120,pumpRPM:2460,
    history:[22,28,24,36,31,40,33,29,43,35,27,24]
  });

  useEffect(()=>{
    const timer=window.setInterval(()=>{
      setMetrics(old=>{
        const cpu=Math.max(8,Math.min(92,old.cpu+Math.round(Math.random()*14-7)));
        const gpu=Math.max(6,Math.min(96,old.gpu+Math.round(Math.random()*16-8)));
        return {
          cpu,
          ram:Math.max(32,Math.min(78,old.ram+Math.round(Math.random()*4-2))),
          gpu,
          storage:old.storage,
          cpuTemp:Math.max(48,Math.min(83,old.cpuTemp+Math.round(Math.random()*4-2))),
          gpuTemp:Math.max(42,Math.min(78,old.gpuTemp+Math.round(Math.random()*4-2))),
          gpuHotspot:Math.max(54,Math.min(91,old.gpuHotspot+Math.round(Math.random()*5-2))),
          vram:Math.max(7.2,Math.min(29.5,old.vram+(Math.random()*1.2-.6))),
          down:Math.max(4,Math.min(95,old.down+Math.round(Math.random()*16-8))),
          up:Math.max(2,Math.min(60,old.up+Math.round(Math.random()*8-4))),
          fanRPM:Math.max(720,Math.min(1850,old.fanRPM+Math.round(Math.random()*70-35))),
          pumpRPM:Math.max(2100,Math.min(2850,old.pumpRPM+Math.round(Math.random()*28-14))),
          history:[...old.history.slice(-17),cpu]
        };
      });
    },1600);
    return ()=>window.clearInterval(timer);
  },[]);

  const items=[
    {label:"CPU",value:metrics.cpu,unit:"%",icon:Cpu,color:"blue"},
    {label:"DDR5 RAM",value:metrics.ram,unit:"%",icon:MemoryStick,color:"violet"},
    {label:"GPU",value:metrics.gpu,unit:"%",icon:Gauge,color:"cyan"},
    {label:"NVMe SSD",value:metrics.storage,unit:"%",icon:HardDrive,color:"amber"}
  ];

  const hardware=[
    {label:"PROCESSOR",value:"AMD Ryzen 9 9950X3D2",detail:"16 cores · 32 threads",icon:Cpu},
    {label:"GRAPHICS",value:"MSI GeForce RTX 5090",detail:"32GB GDDR7 · Lightning Z class",icon:Gauge},
    {label:"MOTHERBOARD",value:"ASRock X870E Taichi",detail:"AM5 · PCIe 5.0 · Wi-Fi 7",icon:CircuitBoard},
    {label:"MEMORY",value:"G.Skill Trident Z5 RGB",detail:"64GB DDR5 · Dual channel",icon:MemoryStick},
    {label:"STORAGE",value:"3 × WD_BLACK SN8100",detail:"3 × 2TB NVMe · 6TB total · PCIe 5.0",icon:HardDrive},
    {label:"COOLING",value:"360mm liquid cooling",detail:"AIO radiator · Pump monitored",icon:Droplets},
    {label:"POWER SUPPLY",value:"Seasonic PRIME TX-1600",detail:"1600W · 80 PLUS Titanium class",icon:Zap},
    {label:"DISPLAY",value:"ROG Swift OLED 27-inch",detail:"High-refresh QHD showcase panel",icon:Monitor}
  ];

  return <aside className="server-side-panel">
    <div className="server-side-head">
      <div className="server-side-title">
        <span className="server-side-icon"><Activity size={19}/></span>
        <div><span className="eyebrow">SYSTEM OVERVIEW</span><h2>Server Monitor</h2></div>
      </div>
      <span className="server-sim-badge"><i/> SIMULATED</span>
    </div>

    <div className="server-rig-identity">
      <div className="server-rig-visual"><span className="rig-glow"/><div className="rig-case"><i/><i/><i/><b>H</b></div></div>
      <div className="server-rig-copy">
        <span>HEXRUT RIG-01</span>
        <strong>EXTREME GAMING PC</strong>
        <small>SHOWCASE HARDWARE PROFILE</small>
      </div>
    </div>

    <div className="server-side-status"><span className="server-side-pulse"/> SYSTEM ONLINE <span>DEMO MODE</span></div>

    <div className="server-side-section-label">LIVE PERFORMANCE</div>
    <div className="server-side-metrics">
      {items.map(item=>{
        const Icon=item.icon;
        return <div className="server-side-metric" key={item.label}>
          <div className="server-side-metric-head">
            <span><Icon size={15}/>{item.label}</span>
            <strong>{item.value}<small>{item.unit}</small></strong>
          </div>
          <div className={"server-side-track tone-"+item.color}><i style={{width:item.value+"%"}}/></div>
        </div>;
      })}
    </div>

    <div className="server-side-chart-wrap">
      <div className="server-side-chart-head"><span>CPU LOAD HISTORY</span><b>LIVE GRAPH</b></div>
      <div className="server-side-chart">{metrics.history.map((value,index)=><i key={index} style={{height:value+"%"}}/>)}</div>
      <div className="server-side-axis"><span>LAST 30 SEC</span><span>NOW</span></div>
    </div>

    <div className="server-side-section-label">HARDWARE PROFILE</div>
    <div className="server-hardware-list">
      {hardware.map((part)=>{
        const Icon=part.icon;
        return <div className="server-hardware-row" key={part.label}>
          <span className="server-hardware-icon"><Icon size={15}/></span>
          <div><small>{part.label}</small><strong>{part.value}</strong><em>{part.detail}</em></div>
        </div>;
      })}
    </div>

    <div className="server-side-section-label">THERMALS & COOLING</div>
    <div className="server-side-readings">
      <div><span><Thermometer size={15}/> CPU package</span><strong>{metrics.cpuTemp}°C</strong></div>
      <div><span><Thermometer size={15}/> GPU core / hotspot</span><strong>{metrics.gpuTemp}° / {metrics.gpuHotspot}°C</strong></div>
      <div><span><MemoryStick size={15}/> GPU VRAM</span><strong>{metrics.vram.toFixed(1)} / 32 GB</strong></div>
      <div><span><Fan size={15}/> Case / radiator fans</span><strong>{metrics.fanRPM.toLocaleString()} RPM</strong></div>
      <div><span><Droplets size={15}/> AIO pump</span><strong>{metrics.pumpRPM.toLocaleString()} RPM</strong></div>
      <div><span><ArrowDownUp size={15}/> Network down / up</span><strong>{metrics.down}/{metrics.up} Mbps</strong></div>
      <div><span><Radio size={15}/> Telemetry engine</span><strong className="server-side-ready">ACTIVE</strong></div>
    </div>

    <div className="server-side-disclaimer">SIMULATED HARDWARE PROFILE · ALL LIVE VALUES ARE GENERATED FOR UI DEMO ONLY. NOT READ FROM A PHYSICAL PC.</div>
    <button className="server-side-open" onClick={onOpen}>Open full monitor <span>↗</span></button>
  </aside>;
}
