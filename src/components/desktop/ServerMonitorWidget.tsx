"use client";

import { hardwareProfile } from "./hardwareProfile";

export default function ServerMonitorWidget({onOpen}:{onOpen:()=>void}) {
  const hardware = hardwareProfile;

  return <aside className="server-side-panel server-hardware-showcase">
    <div className="server-hardware-heading">
      <div><span className="eyebrow">HARDWARE PROFILE</span></div>
      <span className="server-hardware-online"><i/> ONLINE</span>
    </div>

    <div className="server-rig-identity">
      <div className="server-rig-visual"><span className="rig-glow"/><div className="rig-case"><i/><i/><i/><b>PC</b></div></div>
      <div className="server-rig-copy">
        <strong className="pc-device-name">PC Cap Ayam Sahaja</strong>
        <small>PERSONAL HARDWARE SETUP</small>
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

    <div className="server-hardware-footer"><span>9 COMPONENTS</span><span>HARDWARE REFERENCE</span></div>
    <button className="server-side-open" onClick={onOpen}>Open Server Monitor <span>↗</span></button>
  </aside>;
}
