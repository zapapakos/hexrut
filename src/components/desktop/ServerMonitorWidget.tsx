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
    {label:"STORAGE",value:"5TB · 3 Drives",detail:"1TB Samsung 990 PRO (Gen4) · 2TB WD_BLACK SN8100 + 2TB Crucial T705 (Gen5)",icon:HardDrive},
    {label:"COOLING",value:"360mm liquid cooling",detail:"AIO radiator · Pump monitored",icon:Droplets},
    {label:"POWER SUPPLY",value:"Seasonic PRIME TX-1600",detail:"1600W · 80 PLUS Titanium class",icon:Zap},
    {label:"DISPLAY",value:"ROG Swift OLED 27-inch",detail:"High-refresh QHD showcase panel",icon:Monitor}
  ];

  return <aside className="server-side-panel server-hardware-showcase">
    <div className="server-hardware-heading">
      <div><span className="eyebrow">SYSTEM PROFILE</span><h2>Hardware Profile</h2></div>
      <span className="server-hardware-online"><i/> ONLINE</span>
    </div>

    <div className="server-rig-identity">
      <div className="server-rig-visual"><span className="rig-glow"/><div className="rig-case"><i/><i/><i/><b>PC</b></div></div>
      <div className="server-rig-copy">
        <strong>PC Cap Ayam Sahaja</strong>
        <small>SHOWCASE HARDWARE PROFILE</small>
      </div>
    </div>

    <div className="server-hardware-list" aria-label="Hardware components">
      {hardware.map((part)=>{
        const Icon=part.icon;
        return <div className="server-hardware-row" key={part.label}>
          <span className="server-hardware-icon"><Icon size={15}/></span>
          <div><small>{part.label}</small><strong>{part.value}</strong><em>{part.detail}</em></div>
        </div>;
      })}
    </div>

    <div className="server-hardware-footer"><span>8 COMPONENTS</span><span>LIVE SYSTEM PROFILE</span></div>
    <button className="server-side-open" onClick={onOpen}>Open live monitor <span>↗</span></button>
  </aside>;
}
