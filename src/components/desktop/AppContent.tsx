"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { hardwareProfile } from "./hardwareProfile";
import { useTelemetry } from "./TelemetryContext";
import {
  Activity, ArrowDownUp, CalendarDays, Check, ChevronRight, Cpu, ExternalLink, Film, Captions, Code, Shield,
  Github, HardDrive, Mail, MessageSquare, Plus, Radio, ShieldCheck,
  Thermometer, Wifi, X, CircuitBoard, Fan, Gauge, MemoryStick, Monitor, Droplets, Zap,
  Code2, Gamepad2, Heart, Smartphone, Target, Wrench, UserRound,
  ArrowLeft, FileText, Folder, FolderOpen, Home, Search, Play, Pause, Volume2, VolumeX, Signal
} from "lucide-react";

type AppId = "profile" | "experience" | "contact" | "files" | "notes" | "gallery" | "music" | "calendar" | "guestbook" | "visitors" | "monitor" | "settings" | "admin";
type SiteSettings = {
 profile?: {displayName?:string;alias?:string;fakeName?:string;headline?:string;bio?:string;email?:string;links?:{label:string;url:string}[]};
 media?: {title?:string;url?:string;type?:string}[];
 theme?: {accent?:string;background?:string;glass?:boolean};
};


type ExplorerFileEntry = {kind:"file";id:string;name:string;detail:string};
type ExplorerFolderEntry = {kind:"folder";id:string;name:string;description:string;children:ExplorerEntry[]};
type ExplorerEntry = ExplorerFileEntry | ExplorerFolderEntry;
const explorerFile=(id:string,name:string,detail:string):ExplorerFileEntry=>({kind:"file",id,name,detail});
const explorerFolder=(id:string,name:string,description:string,children:ExplorerEntry[]):ExplorerFolderEntry=>({kind:"folder",id,name,description,children});
type MovieRecord={id:string;title:string;year:number;genre:string;badge?:string};
type MovieRow=[string,string,number,string,string?];
const movieFolder=(m:MovieRecord):ExplorerFolderEntry=>explorerFolder("movie-"+m.id,m.title+" ("+m.year+")",m.year+" · "+m.genre+" · "+(m.badge||"CATALOGUE"),[
  explorerFile("movie-"+m.id+"-video",m.title+" ("+m.year+").mkv","Video catalogue entry · media file not included"),
  explorerFile("movie-"+m.id+"-poster",m.title+" ("+m.year+")_poster.jpg","Poster listing · artwork placeholder"),
  explorerFile("movie-"+m.id+"-info","movie-info.nfo","Movie information listing"),
  explorerFolder("movie-"+m.id+"-subtitles","Subtitles","Subtitle track metadata · no subtitle files included",[
    explorerFile("movie-"+m.id+"-en",m.title+" ("+m.year+").en.srt","English subtitle listing · SRT"),
    explorerFile("movie-"+m.id+"-ms",m.title+" ("+m.year+").ms.srt","Malay subtitle listing · SRT"),
    explorerFile("movie-"+m.id+"-id",m.title+" ("+m.year+").id.srt","Indonesian subtitle listing · SRT"),
    explorerFile("movie-"+m.id+"-zh",m.title+" ("+m.year+").zh.srt","Chinese subtitle listing · SRT"),
    explorerFile("movie-"+m.id+"-ass",m.title+" ("+m.year+").en.ass","Styled subtitle listing · ASS")
  ])
]);
const movieCollection=(id:string,name:string,description:string,rows:MovieRow[]):ExplorerFolderEntry=>
  explorerFolder(id,name,description,rows.map(([movieId,title,year,genre,badge])=>movieFolder({id:movieId,title,year,genre,badge})));
type SecurityCatalogRow=[string,string,string];
const securityFiles=(group:string,rows:SecurityCatalogRow[]):ExplorerEntry[]=>rows.map(([id,name,detail])=>explorerFile("hc-"+group+"-"+id,name,detail));
const hackingCatalogue=explorerFolder("hacking","Hacking & Cybersecurity","Security learning catalogue · authorised labs, defensive analysis and incident response",[
  explorerFolder("hack-basics","Cybersecurity Basics","Core security principles, privacy and safe computing",securityFiles("basics",[
    ["fundamentals","Cybersecurity_Fundamentals.pdf","Security foundations and terminology"],["cia","CIA_Triad_Reference.txt","Confidentiality · Integrity · Availability"],["threat-model","Threat_Modelling_Workbook.docx","Identify assets, threats and mitigations"],["privacy","Privacy_Encryption_And_Data_Protection.pdf","Privacy, encryption and data protection"],["ethics","Responsible_Security_Research_Code.md","Ethics and responsible disclosure"],["glossary","Cybersecurity_Glossary_AZ.pdf","Security glossary and concepts"],["passwords","Password_Safety_Checklist.pdf","Unique passwords and password managers"],["mfa","Multi_Factor_Authentication_Guide.md","Protect accounts with MFA"]
  ])),
  explorerFolder("hack-labs","Ethical Hacking & Penetration Testing Labs","Written permission and isolated training systems only",securityFiles("labs",[
    ["scope","Authorisation_And_Scope_Template.docx","Document ownership, written permission and test boundaries"],["rules","Isolated_Lab_Safety_Rules.pdf","Safe practice in a private lab"],["method","Penetration_Testing_Methodology_Overview.pdf","Assessment lifecycle and reporting"],["report","Vulnerability_Report_Template.docx","Responsible disclosure report template"],["topology","Private_Lab_Network_Diagram.drawio","Isolated training network layout"],["checklist","Before_Testing_Authorisation_Checklist.md","Confirm approved scope before testing"],["notes","Lab_Observation_Log.md","Record observations from owned lab systems"],["ctf","CTF_Challenge_Tracker.xlsx","Track legal capture-the-flag exercises"]
  ])),
  explorerFolder("hack-rat-malware","RAT & Malware Analysis","Remote-access trojans, spyware and malware · detection and safe investigation",[
    explorerFolder("hack-rat-triage","RAT Detection & Triage","Recognise suspicious remote-control behaviour",securityFiles("rat",[
      ["indicators","RAT_Behaviour_Indicators.md","Unexpected remote access, persistence and network indicators"],["triage","Remote_Access_Trojan_Triage_Checklist.pdf","Defensive triage checklist"],["processes","Suspicious_Process_Review_Notes.md","Review unknown processes and parent-child relationships"],["connections","Unexpected_Remote_Connection_Review.csv","Incident review template"],["containment","RAT_Containment_Runbook.md","Isolate affected devices and preserve evidence"],["accounts","Compromised_Account_Recovery.md","Revoke sessions and rotate credentials"]
    ])),
    explorerFolder("hack-malware-static","Static Malware Analysis","Inspect suspicious files without executing them",securityFiles("malstatic",[
      ["hashes","File_Hash_And_Reputation_Report.csv","Record cryptographic hashes and reputation checks"],["pe","PE_Metadata_And_Signature_Review.pdf","Executable metadata and signature review"],["strings","Strings_And_Imports_Review.md","Static indicators and imported-function review"],["yara","Defensive_YARA_Rule_Template.yar","Template for defensive file detection"],["ioc","Malware_IOC_Collection_Template.json","Indicators of compromise record"],["apk","Android_APK_Static_Analysis_Notes.md","Review Android app permissions and package metadata"]
    ])),
    explorerFolder("hack-malware-families","Malware Families & Threat Notes","Threat research and defensive recognition",securityFiles("families",[
      ["trojan","Trojan_And_Backdoor_Reference.pdf","Trojan and backdoor behaviour"],["spyware","Spyware_And_Stalkerware_Awareness.md","Detection and personal-device protection"],["ransomware","Ransomware_Indicators_And_Recovery.pdf","Recognise incidents and protect backups"],["rootkit","Rootkit_Detection_Concepts.md","Host integrity and rootkit warning signs"],["botnet","Botnet_Traffic_Indicators.md","Identify suspicious command-and-control patterns"],["loader","Malware_Loader_And_Dropper_Notes.md","Threat taxonomy and detection clues"]
    ])),
    explorerFolder("hack-malware-sandbox","Sandbox & Behaviour Reports","Controlled analysis in an isolated disposable environment",securityFiles("sandbox",[
      ["policy","Malware_Sandbox_Safety_Policy.pdf","Isolation and containment requirements"],["report","Sandbox_Behaviour_Report_Template.docx","Document observed behaviour"],["network","Sandbox_Network_Observations.csv","Record outbound indicators for defenders"],["cleanup","Analysis_VM_Reset_Checklist.md","Reset disposable analysis environment"]
    ])),
    explorerFolder("hack-malware-recovery","Malware Cleanup & Recovery","Contain, eradicate and recover compromised endpoints",securityFiles("recovery",[
      ["plan","Malware_Removal_And_Recovery_Plan.md","Defensive response and recovery steps"],["persistence","Persistence_Check_Reference.pdf","Review common persistence locations"],["lessons","Malware_Incident_Lessons_Learned.docx","Post-incident review"]
    ]))
  ]),
  explorerFolder("hack-bruteforce","Brute Force & Password Auditing","Credential-attack awareness, detection and account protection",[
    explorerFolder("hack-password-audit","Password Audit","Review password policy and exposed credentials safely",securityFiles("pw-audit",[
      ["policy","Password_Policy_Assessment.xlsx","Password policy assessment worksheet"],["strength","Password_Strength_Guidance.pdf","Length, uniqueness and password-manager guidance"],["breach","Breached_Credential_Response.md","Response guidance · never store real passwords here"],["mfa","MFA_Deployment_Checklist.pdf","Multi-factor authentication rollout"],["vault","Password_Vault_And_Secrets_Handling.md","Secure secrets storage and rotation"]
    ])),
    explorerFolder("hack-bruteforce-detection","Brute Force Detection","Detect repeated failed logins and abnormal authentication activity",securityFiles("bf-detect",[
      ["logs","Authentication_Log_Review_Template.csv","Failed-login event review fields"],["patterns","Repeated_Login_Failure_Detection_Notes.md","Defensive detection patterns"],["alerts","Credential_Attack_Alert_Playbook.md","Triage and escalation workflow"],["dashboard","Authentication_Monitoring_Dashboard_Spec.docx","Monitoring dashboard requirements"],["spray","Password_Spraying_Awareness_And_Response.md","Recognise and respond to password spraying"]
    ])),
    explorerFolder("hack-bruteforce-prevention","Brute Force Prevention","Layered controls against automated password guessing",securityFiles("bf-prevent",[
      ["lockout","Account_Lockout_And_Throttling_Policy.md","Lockout, cooldown and rate-limit policy"],["rate","Authentication_Rate_Limit_Configuration_Guide.md","Defensive rate-limiting concepts"],["captcha","Risk_Based_Login_Challenge_Guidance.pdf","Challenge suspicious automated sign-ins"],["credential-stuffing","Credential_Stuffing_Defence_Checklist.md","Mitigate reused-password attacks"]
    ]))
  ]),
  explorerFolder("hack-linux-termux","Linux & Termux","Linux administration, Android Termux and secure lab environments",[
    explorerFolder("hack-linux-admin","Linux Administration","Users, permissions, processes and service management",securityFiles("linux-admin",[
      ["filesystem","Linux_Filesystem_And_Permissions.pdf","Filesystem, ownership and permissions"],["users","Linux_User_And_Group_Audit.md","Review local accounts and privileges"],["services","Linux_Service_Inventory.csv","Service inventory template"],["processes","Linux_Process_And_Resource_Review.md","Process monitoring and troubleshooting"],["hardening","Linux_Server_Hardening_Checklist.pdf","Defensive host-hardening checklist"],["firewall","Linux_Firewall_Policy_Notes.md","Host firewall policy and rule review"],["updates","Linux_Patch_And_Update_Management.md","Secure update management"]
    ])),
    explorerFolder("hack-termux","Termux Android Lab","Termux setup and legitimate local learning on Android",securityFiles("termux",[
      ["setup","Termux_Initial_Setup_Guide.md","App setup, storage permissions and package hygiene"],["packages","Termux_Package_Inventory.txt","Package inventory template"],["shell","Termux_Shell_Scripting_Basics.pdf","Shell fundamentals and safe local automation"],["storage","Termux_Storage_And_Backup_Notes.md","Manage local files and backups"],["ssh","Termux_OpenSSH_Secure_Configuration.md","Secure remote administration of owned devices"],["proot","Termux_Proot_Distro_Lab_Notes.md","Disposable Linux userland learning environment"],["python","Termux_Python_Development_Notes.md","Python environment for local scripts"],["git","Termux_Git_And_Project_Backup.md","Version control and project backup"]
    ])),
    explorerFolder("hack-linux-monitoring","Linux Logs & Monitoring","Audit logs, system events and host monitoring",securityFiles("linux-monitor",[
      ["auth","Linux_Authentication_Log_Review.md","Review authentication events"],["auditd","Linux_Auditd_Reference.pdf","Linux audit framework concepts"],["fail2ban","Fail2ban_Defensive_Configuration_Notes.md","Automated defence against repeated login failures"],["integrity","Linux_File_Integrity_Monitoring.md","Detect unexpected system-file changes"],["ssh","SSH_Server_Security_Checklist.pdf","Secure remote administration"]
    ]))
  ]),
  explorerFolder("hack-exploit","Exploit & Vulnerability Research","CVE awareness, secure validation and patch management in authorised labs",[
    explorerFolder("hack-exploit-concepts","Exploit Concepts","High-level vulnerability concepts and secure design",securityFiles("exploit",[
      ["lifecycle","Exploit_Lifecycle_Overview.pdf","Conceptual overview for defenders"],["memory","Memory_Safety_Vulnerability_Notes.md","Memory-safety concepts and secure coding"],["web","Web_Vulnerability_Reference.pdf","Common web application weakness categories"],["privilege","Privilege_Escalation_Risk_Review.md","Identify and remediate excessive privileges"],["mitre","MITRE_ATT_CK_Reference_Index.txt","Threat behaviour reference index"]
    ])),
    explorerFolder("hack-cve","CVE & Patch Tracking","Track advisories, affected versions and remediation status",securityFiles("cve",[
      ["register","CVE_Tracking_Register.xlsx","Vulnerability register template"],["advisory","Security_Advisory_Collection.md","Vendor advisory index"],["priority","CVSS_Risk_Prioritisation_Guide.pdf","Risk-based remediation planning"],["patch","Patch_Verification_Checklist.md","Confirm fixes in controlled test environments"],["dependencies","Dependency_Vulnerability_Review.md","Review vulnerable software components"]
    ])),
    explorerFolder("hack-exploit-lab","Controlled Validation Lab","Document approved test plans and non-destructive verification",securityFiles("exploit-lab",[
      ["scope","Lab_Only_Test_Plan_Template.docx","Approved lab target and scope record"],["evidence","Vulnerability_Evidence_Log.md","Record minimal non-destructive evidence"],["fix","Mitigation_And_Regression_Test_Report.docx","Document remediation and regression checks"],["disclosure","Coordinated_Disclosure_Template.md","Responsible vulnerability disclosure"]
    ]))
  ]),
  explorerFolder("hack-defacement","Defacement Detection & Recovery","Detect unauthorised website changes and restore websites you own",securityFiles("deface",[
    ["baseline","Website_File_Integrity_Baseline.md","Record trusted website file hashes"],["detection","Web_Defacement_Detection_Checklist.pdf","Spot unexpected page and asset changes"],["logs","Web_Server_Access_Log_Review.csv","Incident log review template"],["backup","Website_Backup_And_Restore_Runbook.md","Restore clean and verified backups"],["credentials","CMS_And_Admin_Credential_Recovery.md","Rotate credentials and revoke unknown sessions"],["hardening","CMS_Website_Hardening_Checklist.pdf","Updates, least privilege and file permissions"],["report","Website_Defacement_Incident_Report.docx","Incident timeline and recovery record"],["integrity","Website_Content_Integrity_Monitoring.md","Monitor unexpected content modifications"]
  ])),
  explorerFolder("hack-hijacking","Hijacking & Session Security","Protect accounts, sessions, DNS and network traffic",[
    explorerFolder("hack-session","Session Hijacking Prevention","Secure authentication tokens and browser sessions",securityFiles("session",[
      ["concepts","Session_Security_Concepts.pdf","Session lifecycle and hijacking risk overview"],["cookies","Secure_Cookie_Flags_Reference.md","HttpOnly, Secure and SameSite guidance"],["rotation","Session_Rotation_And_Revocation_Policy.md","Rotate tokens and revoke suspicious sessions"],["takeover","Account_Takeover_Response_Checklist.pdf","Secure accounts after suspected compromise"],["oauth","OAuth_And_Token_Security_Notes.md","Protect delegated access and API tokens"]
    ])),
    explorerFolder("hack-network-hijack","Network Hijacking Awareness","Recognise DNS, ARP and rogue access-point risks",securityFiles("hijack-net",[
      ["dns","DNS_Hijacking_Detection_Notes.md","Review unexpected DNS changes"],["arp","ARP_Spoofing_Detection_Reference.pdf","Defensive network monitoring concepts"],["wifi","Rogue_Access_Point_Response.md","Wireless network incident response"],["tls","TLS_Certificate_And_HTTPS_Validation.md","Validate encrypted connections and certificates"],["browser","Browser_Hijack_And_Extension_Cleanup.md","Remove unwanted extensions and restore settings"]
    ]))
  ]),
  explorerFolder("hack-network","Network & Web Security","Secure network services, web applications and infrastructure",securityFiles("network",[
    ["owasp","OWASP_Top_10_Reference.pdf","Common web application risks"],["http","HTTP_Basics_Notes.txt","Web protocol fundamentals"],["protocols","Network_Protocols_Guide.pdf","Networking fundamentals"],["firewall","Firewall_Rule_Review.xlsx","Firewall review worksheet"],["segmentation","Network_Segmentation_Design.pdf","Separate trusted and untrusted zones"],["headers","Web_Security_Headers_Checklist.md","CSP, HSTS and related controls"],["auth","Web_Authentication_Security_Review.md","Review login and access-control design"],["api","API_Security_Checklist.pdf","Secure API access and input handling"],["wireless","Wireless_Network_Security_Checklist.pdf","Protect home and office Wi-Fi"]
  ])),
  explorerFolder("hack-forensics","Digital Forensics & Incident Response","Evidence handling, investigation timelines and recovery",[
    explorerFolder("hack-forensics-evidence","Digital Forensics","Preserve and document digital evidence",securityFiles("forensics",[
      ["custody","Evidence_Chain_Of_Custody.docx","Evidence handling and custody template"],["timeline","Incident_Timeline_Worksheet.xlsx","Build an event timeline"],["disk","Disk_Image_Handling_Guide.pdf","Preserve forensic copies safely"],["memory","Memory_Analysis_Reference.md","Memory forensics concepts"],["ioc","IOC_Investigation_Worksheet.csv","Correlate indicators across evidence"]
    ])),
    explorerFolder("hack-incident-response","Incident Response","Prepare, contain, eradicate and recover",securityFiles("incident",[
      ["plan","Incident_Response_Plan.docx","Organisation response plan"],["severity","Incident_Severity_Matrix.xlsx","Severity and escalation matrix"],["containment","Containment_Decision_Checklist.md","Containment decision record"],["recovery","System_Recovery_Validation.md","Verify recovery and monitoring"],["postmortem","Post_Incident_Review_Template.docx","Lessons learned and follow-up actions"]
    ]))
  ]),
  explorerFolder("hack-tools","Security Tools & References","Defensive tool inventory and analysis references · catalogue entries only",securityFiles("tools",[
    ["wazuh","Wazuh_SIEM_Reference.txt","Endpoint monitoring and security event analysis"],["sysmon","Sysmon_Event_Reference.txt","Windows endpoint telemetry"],["wireshark","Wireshark_Network_Analysis_Notes.pdf","Inspect authorised lab traffic"],["zeek","Zeek_Network_Monitoring_Reference.txt","Network security telemetry"],["suricata","Suricata_IDS_Reference.txt","Network intrusion detection"],["yara","YARA_Malware_Detection_Notes.md","Defensive file identification rules"],["clamav","ClamAV_Defensive_Scanning_Notes.md","Malware detection and quarantine"],["ghidra","Ghidra_Static_Analysis_Reference.md","Reverse-engineering concepts for defensive analysis"],["jadx","JADX_Android_App_Inspection_Notes.md","Inspect Android application structure"],["zap","OWASP_ZAP_Authorised_Web_Assessment.md","Authorised web security assessment reference"],["inventory","Security_Tool_Inventory.xlsx","Tool purpose, owner and approved-use register"]
  ])),
  explorerFolder("hack-ctf","CTF & Practice","Legal capture-the-flag and sandbox training notes",securityFiles("ctf",[
    ["tracker","CTF_Challenge_Tracker.xlsx","Track legal practice challenges"],["web","Web_CTF_Learning_Notes.md","Web-security exercises in a sandbox"],["linux","Linux_CTF_Learning_Notes.md","Linux fundamentals in training challenges"],["crypto","Cryptography_CTF_Reference.md","Cryptography learning exercises"],["forensics","Digital_Forensics_Practice_Notes.md","Forensics learning notes"],["writeups","CTF_Writeup_Template.md","Document learning outcomes"],["glossary","Security_Terms_Glossary.txt","Cybersecurity terminology"]
  ])),
  explorerFolder("hack-game-trainers","Game Cheats & Trainers · Offline","Trainer catalogue for single-player games only · use offline and respect each game's rules",[
    explorerFolder("hack-trainer-notes","Trainer Guide & Safety","Understand trainer versions, offline mode and safe backups",securityFiles("trainer-guide",[
      ["readme","Offline_Trainer_Catalogue_README.md","Catalogue only · no trainer executables included"],["safety","Single_Player_Trainer_Safety_Checklist.pdf","Back up saves, scan downloads and disconnect online sessions"],["version","Trainer_Game_Version_Compatibility.csv","Record game build, platform and trainer version"],["options","Offline_Trainer_Options_Reference.md","Examples: health, stamina, ammo, resources, currency, skill points and time controls where supported"],["restore","Restore_Game_Files_And_Saves.md","Verify game files and restore clean saves"],["policy","No_Multiplayer_Cheats_Policy.txt","Do not use trainers in online, ranked or anti-cheat protected sessions"]
    ])),
    explorerFolder("hack-trainer-action","Action & Open-World Trainers","Examples of games with trainer listings · single-player story mode only",[
      explorerFile("hc-trainer-cyberpunk","Cyberpunk_2077_Trainer_Profile.txt","WeMod listing currently shows 53 cheat options · verify build compatibility"),
      explorerFile("hc-trainer-rdr2","Red_Dead_Redemption_2_Trainer_Profile.txt","WeMod listing currently shows 11 cheat options · story mode only"),
      explorerFile("hc-trainer-witcher3","The_Witcher_3_Wild_Hunt_Remastered_Trainer_Profile.txt","WeMod listing currently shows 59 cheat options · verify edition"),
      explorerFile("hc-trainer-hogwarts","Hogwarts_Legacy_Trainer_Profile.txt","WeMod listing currently shows 60 cheat options · single-player"),
      explorerFile("hc-trainer-gta4","Grand_Theft_Auto_IV_Trainer_Profile.txt","WeMod listing currently shows 7 cheat options · single-player mode"),
      explorerFile("hc-trainer-ghost","Ghost_of_Tsushima_Directors_Cut_Trainer_Profile.txt","WeMod listing currently shows 33 cheat options · story mode"),
      explorerFile("hc-trainer-gowr","God_of_War_Ragnarok_Trainer_Profile.txt","WeMod listing currently shows 26 cheat options · single-player"),
      explorerFile("hc-trainer-daysgone","Days_Gone_Trainer_Profile.txt","WeMod listing currently shows 34 cheat options · story mode")
    ]),
    explorerFolder("hack-trainer-rpg","RPG & Strategy Trainers","Examples for offline campaigns and solo saves",[
      explorerFile("hc-trainer-skyrim","Skyrim_Special_Edition_Trainer_Profile.txt","WeMod listing currently shows 13 cheat options · offline save"),
      explorerFile("hc-trainer-fallout4","Fallout_4_Trainer_Profile.txt","WeMod listing currently shows 16 cheat options · single-player"),
      explorerFile("hc-trainer-bg3","Baldurs_Gate_3_Trainer_Profile.txt","WeMod listing currently shows 25 cheat options · solo campaign"),
      explorerFile("hc-trainer-mountblade","Mount_And_Blade_II_Bannerlord_Trainer_Profile.txt","WeMod listing currently shows 33 cheat options · single-player campaign"),
      explorerFile("hc-trainer-totalwar","Total_War_Warhammer_III_Trainer_Profile.txt","WeMod listing currently shows 41 cheat options · campaign only"),
      explorerFile("hc-trainer-kcd2","Kingdom_Come_Deliverance_II_Trainer_Profile.txt","WeMod listing currently shows 51 cheat options · single-player"),
      explorerFile("hc-trainer-stardew","Stardew_Valley_Trainer_Profile.txt","WeMod listing currently shows 63 cheat options · solo farm")
    ]),
    explorerFolder("hack-trainer-survival","Survival & Adventure Trainers","Use only in solo worlds or private offline saves",[
      explorerFile("hc-trainer-re4","Resident_Evil_4_Trainer_Profile.txt","WeMod listing currently shows 57 cheat options · campaign only"),
      explorerFile("hc-trainer-wukong","Black_Myth_Wukong_Trainer_Profile.txt","WeMod listing currently shows 44 cheat options · single-player"),
      explorerFile("hc-trainer-valheim","Valheim_Trainer_Profile.txt","WeMod listing currently shows 95 cheat options · private solo world only"),
      explorerFile("hc-trainer-dyinglight","Dying_Light_Trainer_Profile.txt","WeMod listing currently shows 38 cheat options · solo/offline only"),
      explorerFile("hc-trainer-terraria","Terraria_Trainer_Profile.txt","WeMod listing currently shows 10 cheat options · solo world only")
    ]),
    explorerFolder("hack-trainer-reference","Trainer Feature Reference","Examples of trainer features; availability depends on each game",securityFiles("trainer-ref",[
      ["health","Health_And_Stamina_Options.md","Health, stamina and damage options where supported"],["inventory","Inventory_And_Resource_Options.md","Inventory capacity, crafting resources and item counts"],["currency","Currency_And_Economy_Options.md","In-game currency and economy options"],["skills","Skill_And_Experience_Options.md","Experience, skill points and progression"],["world","World_Time_And_Movement_Options.md","Time, movement and world-state options"],["compatibility","Trainer_Compatibility_Troubleshooting.md","Game updates, platform versions and save backups"]
    ]))
  ])
]);
const explorerTree:ExplorerEntry[]=[
  explorerFolder("games","Games","A curated game catalogue from classic eras to 2026",[
    explorerFolder("games-classic","Classics & Arcade","1970s–1999 · arcade, computer and console classics",[
      explorerFile("g-pacman","Pac-Man · 1980","Arcade · Maze"),explorerFile("g-donkey","Donkey Kong · 1981","Arcade · Platform"),
      explorerFile("g-tetris","Tetris · 1984","Puzzle"),explorerFile("g-mario","Super Mario Bros. · 1985","Platform"),
      explorerFile("g-zelda","The Legend of Zelda · 1986","Action Adventure"),explorerFile("g-sonic","Sonic the Hedgehog · 1991","Platform"),
      explorerFile("g-sf2","Street Fighter II · 1991","Fighting"),explorerFile("g-doom","Doom · 1993","FPS"),
      explorerFile("g-warcraft2","Warcraft II · 1995","RTS Strategy"),explorerFile("g-tombraider","Tomb Raider · 1996","Action Adventure"),
      explorerFile("g-residentevil","Resident Evil · 1996","Survival Horror"),explorerFile("g-ff7","Final Fantasy VII · 1997","JRPG"),
      explorerFile("g-starcraft","StarCraft · 1998","RTS Strategy"),explorerFile("g-half-life","Half-Life · 1998","FPS"),
      explorerFile("g-counterstrike","Counter-Strike · 1999","Tactical FPS")
    ]),
    explorerFolder("games-2000","PC & Console · 2000–2009","A major era for PC, PlayStation, Xbox and handheld games",[
      explorerFile("g-gta3","Grand Theft Auto III · 2001","Open World"),explorerFile("g-vicecity","Grand Theft Auto: Vice City · 2002","Open World"),
      explorerFile("g-warcraft3","Warcraft III · 2002","RTS Strategy"),explorerFile("g-nfsu2","Need for Speed: Underground 2 · 2004","Racing"),
      explorerFile("g-hl2","Half-Life 2 · 2004","FPS"),explorerFile("g-halo2","Halo 2 · 2004","FPS"),
      explorerFile("g-wow","World of Warcraft · 2004","MMORPG"),explorerFile("g-resi4","Resident Evil 4 · 2005","Action Horror"),
      explorerFile("g-gta-sa","Grand Theft Auto: San Andreas · 2004","Open World"),explorerFile("g-gow","God of War · 2005","Action"),
      explorerFile("g-oblivion","The Elder Scrolls IV: Oblivion · 2006","RPG"),explorerFile("g-crysis","Crysis · 2007","FPS"),
      explorerFile("g-assassins","Assassin’s Creed · 2007","Action Adventure"),explorerFile("g-cod4","Call of Duty 4: Modern Warfare · 2007","FPS"),
      explorerFile("g-halo3","Halo 3 · 2007","FPS"),explorerFile("g-mw","Need for Speed: Most Wanted · 2005","Racing"),
      explorerFile("g-l4d","Left 4 Dead · 2008","Co-op FPS"),explorerFile("g-minecraft","Minecraft · 2009","Sandbox")
    ]),
    explorerFolder("games-2010","Modern Era · 2010–2019","Online worlds, esports, open worlds and indie hits",[
      explorerFile("g-skyrim","The Elder Scrolls V: Skyrim · 2011","Open World RPG"),explorerFile("g-dark-souls","Dark Souls · 2011","Action RPG"),
      explorerFile("g-lol","League of Legends · 2009 / 2010s","MOBA"),explorerFile("g-dota2","Dota 2 · 2013","MOBA"),
      explorerFile("g-gta5","Grand Theft Auto V · 2013","Open World"),explorerFile("g-csgo","Counter-Strike: Global Offensive · 2012","Tactical FPS"),
      explorerFile("g-witcher3","The Witcher 3: Wild Hunt · 2015","Open World RPG"),explorerFile("g-rocket","Rocket League · 2015","Sports / Racing"),
      explorerFile("g-r6","Rainbow Six Siege · 2015","Tactical FPS"),explorerFile("g-overwatch","Overwatch · 2016","Hero Shooter"),
      explorerFile("g-pubg","PUBG: Battlegrounds · 2017","Battle Royale"),explorerFile("g-fortnite","Fortnite · 2017","Battle Royale"),
      explorerFile("g-zelda-botw","The Legend of Zelda: Breath of the Wild · 2017","Action Adventure"),explorerFile("g-rdr2","Red Dead Redemption 2 · 2018","Open World"),
      explorerFile("g-apex","Apex Legends · 2019","Battle Royale FPS"),explorerFile("g-sekiro","Sekiro: Shadows Die Twice · 2019","Action"),
      explorerFile("g-re2","Resident Evil 2 · 2019","Survival Horror"),explorerFile("g-mhworld","Monster Hunter: World · 2018","Action RPG")
    ]),
    explorerFolder("games-2020","Recent Era · 2020–2025","Recent PC, console and mobile releases",[
      explorerFile("g-cyberpunk","Cyberpunk 2077 · 2020","Open World RPG"),explorerFile("g-hades","Hades · 2020","Roguelike"),
      explorerFile("g-valheim","Valheim · 2021","Survival / Co-op"),explorerFile("g-forza5","Forza Horizon 5 · 2021","Racing"),
      explorerFile("g-elden","Elden Ring · 2022","Action RPG"),explorerFile("g-gowr","God of War Ragnarök · 2022","Action Adventure"),
      explorerFile("g-stray","Stray · 2022","Adventure"),explorerFile("g-hogwarts","Hogwarts Legacy · 2023","Action RPG"),
      explorerFile("g-bg3","Baldur’s Gate 3 · 2023","CRPG"),explorerFile("g-alanwake","Alan Wake 2 · 2023","Survival Horror"),
      explorerFile("g-diablo4","Diablo IV · 2023","Action RPG"),explorerFile("g-helldivers","Helldivers 2 · 2024","Co-op Shooter"),
      explorerFile("g-palworld","Palworld · 2024","Survival / Creature Collection"),explorerFile("g-tekken8","Tekken 8 · 2024","Fighting"),
      explorerFile("g-wukong","Black Myth: Wukong · 2024","Action RPG"),explorerFile("g-monsterhunterwilds","Monster Hunter Wilds · 2025","Action RPG"),
      explorerFile("g-kingdom","Kingdom Come: Deliverance II · 2025","RPG"),explorerFile("g-doomdark","Doom: The Dark Ages · 2025","FPS")
    ]),
    explorerFolder("games-2026","2026 Releases & Upcoming","Selected 2026 titles · release timing may vary by platform",[
      explorerFile("g-gta6","Grand Theft Auto VI · 2026","Open World · PS5 / Xbox Series"),
      explorerFile("g-hela","Hela: Of Mice & Magic · 2026","Adventure · PC / Console"),
      explorerFile("g-dow4","Warhammer 40,000: Dawn of War IV · 2026","RTS Strategy · PC"),
      explorerFile("g-edge-memories","Edge of Memories · 2026","Action RPG · PC / Console"),
      explorerFile("g-aeterna","Aeterna Lucis · 2026","Action Platformer · PC / Console"),
      explorerFile("g-dragonquest","Dragon Quest Monsters: The Withered World · 2026","RPG · PC / Console"),
      explorerFile("g-rayman","Rayman Legends Retold · 2026","Platform · PC / Console"),
      explorerFile("g-monsterhunter-switch2","Monster Hunter Wilds · Switch 2 Edition · 2026","Action RPG · Switch 2"),
      explorerFile("g-attack-titan3","Attack on Titan 3 · 2026","Action · PC / Console"),
      explorerFile("g-layton","Professor Layton and the New World of Steam · 2026","Puzzle Adventure"),
      explorerFile("g-poe2","Path of Exile II · 2026","Action RPG")
    ]),
    explorerFolder("online-games","Online Game","Installed online game folders",[
      explorerFolder("online-ragnarok-new-world","Ragnarok The New World","Game folder · based on the roworldsea directory shown",[
        explorerFolder("ronw-resource","resource","Game resource directory",[]),
        explorerFolder("ronw-roworld","roworld","Game client directory",[]),
        explorerFile("ronw-curlib","curlib.dll","Application extension · 199 KB"),
        explorerFile("ronw-custom-config","customgameconfig.ini","Configuration settings · 1 KB"),
        explorerFile("ronw-downloader","downloader.exe","Application · 1,232 KB"),
        explorerFile("ronw-libeay","libeay32.dll","Application extension · 1,249 KB"),
        explorerFile("ronw-libsasl","libsasl.dll","Application extension · 76 KB"),
        explorerFile("ronw-msvcp","msvcp120.dll","Application extension · 438 KB"),
        explorerFile("ronw-msvcr","msvcr120.dll","Application extension · 942 KB"),
        explorerFile("ronw-openldap","openldap.dll","Application extension · 117 KB"),
        explorerFile("ronw-ssleay","ssleay32.dll","Application extension · 279 KB"),
        explorerFile("ronw-uconfig","uconfig.ini","Configuration settings · 1 KB"),
        explorerFile("ronw-uninstaller","uninst.exe","Application · 4,220 KB"),
        explorerFile("ronw-zlib","zlib.dll","Application extension · 173 KB")
      ])
    ]),
    explorerFolder("games-pc-library","PC & Console Library","Expanded catalogue of PC and console favourites",[
      explorerFile("pc-ghost-tsushima","Ghost of Tsushima Director's Cut","Action adventure · Open world"),
      explorerFile("pc-horizon-zero","Horizon Zero Dawn Complete Edition","Action RPG · Open world"),
      explorerFile("pc-horizon-west","Horizon Forbidden West Complete Edition","Action RPG · Open world"),
      explorerFile("pc-spiderman","Marvel's Spider-Man Remastered","Action adventure"),
      explorerFile("pc-spiderman-miles","Marvel's Spider-Man: Miles Morales","Action adventure"),
      explorerFile("pc-uncharted","Uncharted: Legacy of Thieves Collection","Action adventure"),
      explorerFile("pc-daysgone","Days Gone","Open world · Survival"),
      explorerFile("pc-control","Control Ultimate Edition","Action · Supernatural"),
      explorerFile("pc-deathstranding","Death Stranding Director's Cut","Action adventure"),
      explorerFile("pc-mgs5","Metal Gear Solid V: The Phantom Pain","Stealth action"),
      explorerFile("pc-mass-effect","Mass Effect Legendary Edition","Sci-fi RPG"),
      explorerFile("pc-dragonage","Dragon Age: Inquisition","Fantasy RPG"),
      explorerFile("pc-fallout4","Fallout 4","Open world RPG"),
      explorerFile("pc-falloutnv","Fallout: New Vegas","Open world RPG"),
      explorerFile("pc-starfield","Starfield","Sci-fi RPG"),
      explorerFile("pc-dishonored2","Dishonored 2","Stealth action"),
      explorerFile("pc-prey","Prey","Sci-fi immersive sim"),
      explorerFile("pc-metroexodus","Metro Exodus","FPS · Survival"),
      explorerFile("pc-farcry3","Far Cry 3","Open world FPS"),
      explorerFile("pc-farcry5","Far Cry 5","Open world FPS"),
      explorerFile("pc-farcry6","Far Cry 6","Open world FPS"),
      explorerFile("pc-borderlands3","Borderlands 3","Looter shooter"),
      explorerFile("pc-titanfall2","Titanfall 2","FPS · Mecha"),
      explorerFile("pc-outerworlds","The Outer Worlds","Sci-fi RPG")
    ]),
    explorerFolder("games-online-mmorpg","Online Games & MMORPG","Online worlds, co-op adventures and persistent game services",[
      explorerFile("on-ffxiv","Final Fantasy XIV Online"," MMORPG · PC / Console"),
      explorerFile("on-eso","The Elder Scrolls Online"," MMORPG · PC / Console"),
      explorerFile("on-gw2","Guild Wars 2"," MMORPG · PC"),
      explorerFile("on-lostark","Lost Ark","Action MMORPG · PC"),
      explorerFile("on-bdo","Black Desert Online"," MMORPG · PC / Console"),
      explorerFile("on-newworld","New World"," MMORPG · PC"),
      explorerFile("on-throne","Throne and Liberty"," MMORPG · PC / Console"),
      explorerFile("on-albion","Albion Online","Sandbox MMORPG · PC / Mobile"),
      explorerFile("on-runescape","RuneScape"," MMORPG · PC / Mobile"),
      explorerFile("on-osrs","Old School RuneScape"," MMORPG · PC / Mobile"),
      explorerFile("on-eve","EVE Online","Space MMORPG · PC"),
      explorerFile("on-maplestory","MapleStory","2D MMORPG · PC"),
      explorerFile("on-warframe","Warframe","Online action · Co-op"),
      explorerFile("on-destiny2","Destiny 2","Online FPS · Co-op"),
      explorerFile("on-division2","Tom Clancy's The Division 2","Online looter shooter"),
      explorerFile("on-monsterhunterrise","Monster Hunter Rise","Online co-op · Action RPG"),
      explorerFile("on-phantasy","Phantasy Star Online 2: New Genesis","Online action RPG"),
      explorerFile("on-neverwinter","Neverwinter","Fantasy MMORPG · PC / Console"),
      explorerFile("on-star-trek","Star Trek Online","Sci-fi MMORPG · PC / Console")
    ]),
    explorerFolder("games-mobile-library","Mobile Games","Mobile action, RPG, strategy and competitive games",[
      explorerFile("mob-mlbb","Mobile Legends: Bang Bang","MOBA · Android / iOS"),
      explorerFile("mob-pubgm","PUBG Mobile","Battle royale · Android / iOS"),
      explorerFile("mob-codm","Call of Duty: Mobile","FPS · Android / iOS"),
      explorerFile("mob-freefire","Garena Free Fire","Battle royale · Android / iOS"),
      explorerFile("mob-hok","Honor of Kings","MOBA · Android / iOS"),
      explorerFile("mob-aov","Arena of Valor","MOBA · Android / iOS"),
      explorerFile("mob-wildrift","League of Legends: Wild Rift","MOBA · Android / iOS"),
      explorerFile("mob-clashroyale","Clash Royale","Strategy · Android / iOS"),
      explorerFile("mob-clashclans","Clash of Clans","Strategy · Android / iOS"),
      explorerFile("mob-pokemon-go","Pokémon GO","Location-based · Android / iOS"),
      explorerFile("mob-roblox","Roblox","Online platform · Android / iOS / PC"),
      explorerFile("mob-genshin","Genshin Impact","Action RPG · Mobile / PC / Console"),
      explorerFile("mob-hsr","Honkai: Star Rail","Turn-based RPG · Mobile / PC"),
      explorerFile("mob-zzz","Zenless Zone Zero","Action RPG · Mobile / PC"),
      explorerFile("mob-wuwa","Wuthering Waves","Action RPG · Mobile / PC"),
      explorerFile("mob-reverse1999","Reverse: 1999","Strategy RPG · Mobile / PC"),
      explorerFile("mob-arknights","Arknights","Tower defense RPG · Mobile"),
      explorerFile("mob-bluearchive","Blue Archive","RPG · Mobile"),
      explorerFile("mob-cookie","CookieRun: Kingdom","Strategy RPG · Mobile"),
      explorerFile("mob-asphalt","Asphalt Legends","Arcade racing · Mobile / PC / Console"),
      explorerFile("mob-brawlstars","Brawl Stars","Arena action · Mobile"),
      explorerFile("mob-stumble","Stumble Guys","Party game · Mobile / PC")
    ]),
    explorerFolder("games-racing-library","Racing & Driving","Sim racing, street racing, rally and driving games",[
      explorerFile("race-assetto","Assetto Corsa","Racing simulation · PC / Console"),
      explorerFile("race-acc","Assetto Corsa Competizione","GT racing simulation"),
      explorerFile("race-f1-23","F1 23","Formula racing"),
      explorerFile("race-f1-24","F1 24","Formula racing"),
      explorerFile("race-dirt2","DiRT Rally 2.0","Rally simulation"),
      explorerFile("race-wrc","EA Sports WRC","Rally simulation"),
      explorerFile("race-pcars2","Project CARS 2","Motorsport simulation"),
      explorerFile("race-auto2","Automobilista 2","Racing simulation"),
      explorerFile("race-iracing","iRacing","Online motorsport simulation"),
      explorerFile("race-beamng","BeamNG.drive","Vehicle simulation"),
      explorerFile("race-carx","CarX Drift Racing Online","Drifting · Online"),
      explorerFile("race-crew","The Crew Motorfest","Open-world racing"),
      explorerFile("race-tdusc","Test Drive Unlimited Solar Crown","Open-world racing"),
      explorerFile("race-gt7","Gran Turismo 7","Console racing simulation"),
      explorerFile("race-forza-motorsport","Forza Motorsport","Racing simulation"),
      explorerFile("race-nfsheat","Need for Speed Heat","Street racing"),
      explorerFile("race-nfsunbound","Need for Speed Unbound","Street racing"),
      explorerFile("race-burnout","Burnout Paradise Remastered","Arcade racing"),
      explorerFile("race-trackmania","Trackmania","Time attack · Racing"),
      explorerFile("race-hotwheels","Hot Wheels Unleashed 2: Turbocharged","Arcade racing")
    ]),
    explorerFolder("games-shooter-library","FPS & Shooter Collection","Competitive, tactical, military and co-operative shooters",[
      explorerFile("fps-valorant","Valorant","Tactical FPS · Online"),
      explorerFile("fps-cs2","Counter-Strike 2","Tactical FPS · Online"),
      explorerFile("fps-finals","The Finals","Arena FPS · Online"),
      explorerFile("fps-tarkov","Escape from Tarkov","Extraction FPS"),
      explorerFile("fps-readyornot","Ready or Not","Tactical FPS · Co-op"),
      explorerFile("fps-insurgency","Insurgency: Sandstorm","Tactical FPS"),
      explorerFile("fps-arma3","Arma 3","Military simulation"),
      explorerFile("fps-squad","Squad","Team-based tactical FPS"),
      explorerFile("fps-hellletloose","Hell Let Loose","WWII tactical FPS"),
      explorerFile("fps-battlefield1","Battlefield 1","Military FPS"),
      explorerFile("fps-battlefield2042","Battlefield 2042","Modern warfare FPS"),
      explorerFile("fps-doom-eternal","Doom Eternal","Fast-paced FPS"),
      explorerFile("fps-wolf2","Wolfenstein II: The New Colossus","Story FPS"),
      explorerFile("fps-tf2","Team Fortress 2","Class-based FPS"),
      explorerFile("fps-left4dead2","Left 4 Dead 2","Co-op zombie FPS"),
      explorerFile("fps-payday2","PAYDAY 2","Co-op heist FPS"),
      explorerFile("fps-deeprock","Deep Rock Galactic","Co-op sci-fi FPS"),
      explorerFile("fps-killingfloor2","Killing Floor 2","Co-op survival FPS")
    ]),
    explorerFolder("games-survival-library","Survival, Horror & Sandbox","Survival crafting, exploration and horror experiences",[
      explorerFile("surv-subnautica","Subnautica","Underwater survival"),
      explorerFile("surv-belowzero","Subnautica: Below Zero","Underwater survival"),
      explorerFile("surv-forest","The Forest","Survival horror · Co-op"),
      explorerFile("surv-sonsforest","Sons of the Forest","Survival horror"),
      explorerFile("surv-greenhell","Green Hell","Jungle survival"),
      explorerFile("surv-raft","Raft","Ocean survival · Co-op"),
      explorerFile("surv-rust","Rust","Online survival"),
      explorerFile("surv-dayz","DayZ","Open-world survival"),
      explorerFile("surv-7days","7 Days to Die","Survival crafting"),
      explorerFile("surv-ark","ARK: Survival Ascended","Dinosaur survival"),
      explorerFile("surv-terraria","Terraria","2D sandbox adventure"),
      explorerFile("surv-starbound","Starbound","Sandbox exploration"),
      explorerFile("surv-satisfactory","Satisfactory","Factory building"),
      explorerFile("surv-factorio","Factorio","Automation strategy"),
      explorerFile("surv-dontstarve","Don't Starve Together","Survival · Co-op"),
      explorerFile("surv-phasmophobia","Phasmophobia","Co-op paranormal horror"),
      explorerFile("surv-amnesia","Amnesia: The Dark Descent","Psychological horror"),
      explorerFile("surv-outlast2","Outlast 2","Survival horror"),
      explorerFile("surv-deadbydaylight","Dead by Daylight","Asymmetric horror · Online"),
      explorerFile("surv-little nightmares","Little Nightmares","Atmospheric adventure")
    ]),
    explorerFolder("games-strategy-library","Strategy & Simulation","Management, tactical strategy, building and simulation games",[
      explorerFile("str-civ6","Sid Meier's Civilization VI","Turn-based strategy"),
      explorerFile("str-civ7","Sid Meier's Civilization VII","Turn-based strategy"),
      explorerFile("str-totalwar","Total War: Three Kingdoms","Grand strategy · RTS"),
      explorerFile("str-warhammer3","Total War: Warhammer III","Fantasy strategy"),
      explorerFile("str-eu4","Europa Universalis IV","Grand strategy"),
      explorerFile("str-ck3","Crusader Kings III","Grand strategy"),
      explorerFile("str-hoi4","Hearts of Iron IV","World War strategy"),
      explorerFile("str-stellaris","Stellaris","Space grand strategy"),
      explorerFile("str-frostpunk","Frostpunk","City survival management"),
      explorerFile("str-frostpunk2","Frostpunk 2","City survival management"),
      explorerFile("str-cities2","Cities: Skylines II","City builder"),
      explorerFile("str-planetzoo","Planet Zoo","Management simulation"),
      explorerFile("str-jurassic","Jurassic World Evolution 2","Park management"),
      explorerFile("str-two-point","Two Point Hospital","Management simulation"),
      explorerFile("str-houseflipper","House Flipper 2","Renovation simulation"),
      explorerFile("str-msfs","Microsoft Flight Simulator","Flight simulation"),
      explorerFile("str-dcs","DCS World","Combat flight simulation"),
      explorerFile("str-eurotruck","Euro Truck Simulator 2","Driving simulation"),
      explorerFile("str-ats","American Truck Simulator","Driving simulation"),
      explorerFile("str-powerwash","PowerWash Simulator","Relaxing simulation")
    ]),
    explorerFolder("games-indie-library","Indie & Co-op Collection","Independent, creative and co-operative games",[
      explorerFile("ind-stardew","Stardew Valley","Farming simulation"),
      explorerFile("ind-celeste","Celeste","Precision platformer"),
      explorerFile("ind-dead-cells","Dead Cells","Roguelite action"),
      explorerFile("ind-hollowknight","Hollow Knight","Metroidvania"),
      explorerFile("ind-silksong","Hollow Knight: Silksong","Metroidvania"),
      explorerFile("ind-cuphead","Cuphead","Run-and-gun platformer"),
      explorerFile("ind-undertale","Undertale","Story RPG"),
      explorerFile("ind-omori","OMORI","Psychological RPG"),
      explorerFile("ind-inside","INSIDE","Puzzle platformer"),
      explorerFile("ind-limbo","LIMBO","Puzzle platformer"),
      explorerFile("ind-it-takes-two","It Takes Two","Co-op adventure"),
      explorerFile("ind-a-way-out","A Way Out","Co-op story"),
      explorerFile("ind-unravel2","Unravel Two","Co-op platformer"),
      explorerFile("ind-overcooked2","Overcooked! 2","Co-op party game"),
      explorerFile("ind-humanfallflat","Human: Fall Flat","Physics puzzle · Co-op"),
      explorerFile("ind-astroneer","Astroneer","Space sandbox · Co-op"),
      explorerFile("ind-grounded","Grounded","Survival adventure · Co-op"),
      explorerFile("ind-it-takes-two-friends","Unrailed!","Co-op railway builder")
    ]),
    explorerFolder("games-genre","By Genre","Browse titles by game type",[
      explorerFolder("genre-action","Action & Adventure","Action, stealth and open-world games",[
        explorerFile("ga-gta","Grand Theft Auto series","Open world"),explorerFile("ga-assassin","Assassin’s Creed series","Action adventure"),
        explorerFile("ga-zelda","The Legend of Zelda series","Adventure"),explorerFile("ga-godwar","God of War series","Action"),
        explorerFile("ga-tomb","Tomb Raider series","Adventure")
      ]),
      explorerFolder("genre-rpg","RPG & MMORPG","Role-playing and online worlds",[
        explorerFile("gr-final","Final Fantasy series","JRPG"),explorerFile("gr-elder","The Elder Scrolls series","Western RPG"),
        explorerFile("gr-witcher","The Witcher series","Action RPG"),explorerFile("gr-wow","World of Warcraft","MMORPG"),
        explorerFile("gr-genshin","Genshin Impact","Action RPG")
      ]),
      explorerFolder("genre-fps","FPS & Tactical","First-person and tactical shooters",[
        explorerFile("gf-doom","Doom series","FPS"),explorerFile("gf-cod","Call of Duty series","FPS"),
        explorerFile("gf-counter","Counter-Strike series","Tactical FPS"),explorerFile("gf-rainbow","Rainbow Six series","Tactical FPS"),
        explorerFile("gf-apex","Apex Legends","Hero Battle Royale")
      ]),
      explorerFolder("genre-racing","Racing & Sports","Racing, football and sports titles",[
        explorerFile("gs-nfs","Need for Speed series","Street racing"),explorerFile("gs-forza","Forza series","Racing simulation"),
        explorerFile("gs-gran","Gran Turismo series","Racing simulation"),explorerFile("gs-fifa","EA Sports FC / FIFA series","Football"),
        explorerFile("gs-pes","Pro Evolution Soccer / eFootball series","Football")
      ]),
      explorerFolder("genre-strategy","Strategy & Simulation","Real-time strategy and simulation",[
        explorerFile("gt-warcraft","Warcraft series","RTS"),explorerFile("gt-starcraft","StarCraft series","RTS"),
        explorerFile("gt-civil","Civilization series","Turn-based strategy"),explorerFile("gt-sims","The Sims series","Life simulation"),
        explorerFile("gt-age","Age of Empires series","RTS")
      ]),
      explorerFolder("genre-horror","Horror & Survival","Horror, survival and suspense",[
        explorerFile("gh-resi","Resident Evil series","Survival horror"),explorerFile("gh-silent","Silent Hill series","Psychological horror"),
        explorerFile("gh-alan","Alan Wake series","Survival horror"),explorerFile("gh-outlast","Outlast series","Horror"),
        explorerFile("gh-deadspace","Dead Space series","Sci-fi horror")
      ]),
      explorerFolder("genre-fighting","Fighting & Arcade","Fighting and arcade classics",[
        explorerFile("gf-street","Street Fighter series","Fighting"),explorerFile("gf-tekken","Tekken series","Fighting"),
        explorerFile("gf-mk","Mortal Kombat series","Fighting"),explorerFile("gf-kof","The King of Fighters series","Fighting"),
        explorerFile("gf-smash","Super Smash Bros. series","Platform fighting")
      ]),
      explorerFolder("genre-indie","Indie & Co-op","Independent games and co-operative play",[
        explorerFile("gi-minecraft","Minecraft","Sandbox"),explorerFile("gi-hades","Hades","Roguelike"),
        explorerFile("gi-among","Among Us","Social deduction"),explorerFile("gi-stardew","Stardew Valley","Life simulation"),
        explorerFile("gi-helldivers","Helldivers 2","Co-op shooter")
      ]),
      explorerFolder("ragnarok-series","Ragnarok Online Series","Online MMORPG titles from the Ragnarok universe",[
        explorerFolder("ragnarok-classic","Ragnarok Online","Classic PC MMORPG and related releases",[
          explorerFile("ro-classic","Ragnarok Online (Classic)","PC MMORPG · Classic Midgard"),
          explorerFile("ro2","Ragnarok Online 2","PC MMORPG · 3D world"),
          explorerFile("rom-eternal-love","Ragnarok M: Eternal Love","Mobile MMORPG"),
          explorerFile("ro-origin","Ragnarok Origin","Mobile / PC MMORPG"),
          explorerFile("ro-x","Ragnarok X: Next Generation","Mobile / PC MMORPG")
        ]),
        explorerFolder("ragnarok-ro3","Ragnarok Online 3 (RO3)","Official game listing · release date to be announced",[
          explorerFile("ro3-overview","Ragnarok_Online_3_Overview.txt","RO3 · Fantasy MMORPG · PC / iOS / Android listing"),
          explorerFile("ro3-classes","RO3_Class_Reference.txt","Class and profession index · listing only"),
          explorerFile("ro3-midgard","RO3_Midgard_Exploration.txt","World exploration reference · listing only"),
          explorerFile("ro3-combat","RO3_Combat_System_Notes.txt","Combat and progression reference · listing only")
        ])
      ])
    ])
  ]),
  explorerFolder("movies","Movies","Movie archive · classics, popular films and recent cinema",[
    movieCollection("movies-classics","Classics · 1920–1999","Classic cinema and landmark films",[
      ["metropolis","Metropolis",1927,"Sci-Fi"],["casablanca","Casablanca",1942,"Romance · Drama"],["wonderful-life","It's a Wonderful Life",1946,"Drama"],["bicycle-thieves","Bicycle Thieves",1948,"Drama"],["sunset-blvd","Sunset Boulevard",1950,"Drama · Noir"],["singin-rain","Singin' in the Rain",1952,"Musical"],["seven-samurai","Seven Samurai",1954,"Action · Drama"],["12-angry-men","12 Angry Men",1957,"Drama"],["vertigo","Vertigo",1958,"Mystery"],["psycho","Psycho",1960,"Horror"],["lawrence-arabia","Lawrence of Arabia",1962,"Adventure"],["good-bad-ugly","The Good, the Bad and the Ugly",1966,"Western"],["2001-space","2001: A Space Odyssey",1968,"Sci-Fi"],["godfather","The Godfather",1972,"Crime · Drama"],["jaws","Jaws",1975,"Thriller"],["star-wars","Star Wars: A New Hope",1977,"Sci-Fi"],["alien","Alien",1979,"Sci-Fi · Horror"],["shining","The Shining",1980,"Horror"],["blade-runner","Blade Runner",1982,"Sci-Fi"],["back-future","Back to the Future",1985,"Sci-Fi · Comedy"],["die-hard","Die Hard",1988,"Action"],["goodfellas","Goodfellas",1990,"Crime"],["terminator2","Terminator 2: Judgment Day",1991,"Sci-Fi · Action"],["jurassic-park","Jurassic Park",1993,"Adventure"],["shawshank","The Shawshank Redemption",1994,"Drama"],["pulp-fiction","Pulp Fiction",1994,"Crime"],["matrix","The Matrix",1999,"Sci-Fi · Action"]
    ]),
    movieCollection("movies-2000s","2000–2009","Blockbusters, animation, action and award-winning films",[
      ["gladiator","Gladiator",2000,"Action · Drama"],["memento","Memento",2000,"Mystery"],["lotr-fellowship","The Lord of the Rings: The Fellowship of the Ring",2001,"Fantasy"],["harry-potter-1","Harry Potter and the Philosopher's Stone",2001,"Fantasy"],["city-of-god","City of God",2002,"Crime"],["finding-nemo","Finding Nemo",2003,"Animation"],["lotr-return","The Lord of the Rings: The Return of the King",2003,"Fantasy"],["eternal-sunshine","Eternal Sunshine of the Spotless Mind",2004,"Romance · Sci-Fi"],["batman-begins","Batman Begins",2005,"Action"],["prestige","The Prestige",2006,"Mystery"],["departed","The Departed",2006,"Crime"],["ratatouille","Ratatouille",2007,"Animation"],["no-country","No Country for Old Men",2007,"Crime"],["dark-knight","The Dark Knight",2008,"Superhero"],["wall-e","WALL·E",2008,"Animation"],["slumdog","Slumdog Millionaire",2008,"Drama"],["avatar","Avatar",2009,"Sci-Fi"],["up","Up",2009,"Animation"]
    ]),
    movieCollection("movies-2010s","2010–2019","Modern cinema, global hits and popular franchises",[
      ["inception","Inception",2010,"Sci-Fi"],["social-network","The Social Network",2010,"Drama"],["intouchables","The Intouchables",2011,"Comedy · Drama"],["avengers","The Avengers",2012,"Superhero"],["interstellar","Interstellar",2014,"Sci-Fi"],["whiplash","Whiplash",2014,"Drama · Music"],["mad-max","Mad Max: Fury Road",2015,"Action"],["inside-out","Inside Out",2015,"Animation"],["arrival","Arrival",2016,"Sci-Fi"],["la-la-land","La La Land",2016,"Musical"],["your-name","Your Name",2016,"Anime · Romance"],["dunkirk","Dunkirk",2017,"War"],["get-out","Get Out",2017,"Horror"],["coco","Coco",2017,"Animation"],["spiderverse","Spider-Man: Into the Spider-Verse",2018,"Animation"],["green-book","Green Book",2018,"Drama"],["parasite","Parasite",2019,"Thriller"],["joker","Joker",2019,"Crime · Drama"],["endgame","Avengers: Endgame",2019,"Superhero"]
    ]),
    movieCollection("movies-2020s","2020–2026","Recent releases and upcoming cinema selections",[
      ["tenet","Tenet",2020,"Sci-Fi"],["soul","Soul",2020,"Animation"],["dune","Dune",2021,"Sci-Fi"],["spider-no-way","Spider-Man: No Way Home",2021,"Superhero"],["everything-everywhere","Everything Everywhere All at Once",2022,"Sci-Fi · Comedy"],["top-gun","Top Gun: Maverick",2022,"Action"],["the-batman","The Batman",2022,"Crime"],["puss-boots","Puss in Boots: The Last Wish",2022,"Animation"],["oppenheimer","Oppenheimer",2023,"Biography"],["barbie","Barbie",2023,"Comedy"],["spiderverse2","Spider-Man: Across the Spider-Verse",2023,"Animation"],["godzilla-minus-one","Godzilla Minus One",2023,"Sci-Fi"],["dune2","Dune: Part Two",2024,"Sci-Fi"],["inside-out2","Inside Out 2",2024,"Animation"],["deadpool-wolverine","Deadpool & Wolverine",2024,"Superhero"],["wild-robot","The Wild Robot",2024,"Animation"],["minecraft-movie","A Minecraft Movie",2025,"Adventure"],["superman-2025","Superman",2025,"Superhero"],["zootopia2","Zootopia 2",2025,"Animation"],["avatar-fire-ash","Avatar: Fire and Ash",2025,"Sci-Fi"],["project-hail-mary","Project Hail Mary",2026,"Sci-Fi"],["super-mario-galaxy","The Super Mario Galaxy Movie",2026,"Animation"],["toy-story5","Toy Story 5",2026,"Animation"],["avengers-doomsday","Avengers: Doomsday",2026,"Superhero"]
    ])
  ]),
  hackingCatalogue,
  explorerFolder("source-code","Source Code","Expanded development catalogue · project and filename listings",[
    explorerFolder("source-android","Android Projects","Native and cross-platform Android development",[
      explorerFolder("android-kotlin","Kotlin / Jetpack Compose","Native Android · modern UI and app architecture",[
        explorerFile("and-kotlin-main","MainActivity.kt","Application entry point"),
        explorerFile("and-kotlin-compose","MainScreen.kt","Jetpack Compose screen"),
        explorerFile("and-kotlin-viewmodel","MainViewModel.kt","UI state and business logic"),
        explorerFile("and-kotlin-repository","AppRepository.kt","Data access layer"),
        explorerFile("and-kotlin-database","AppDatabase.kt","Room database"),
        explorerFile("and-kotlin-dao","AppDao.kt","Room data access object"),
        explorerFile("and-kotlin-model","Motorcycle.kt","Data model"),
        explorerFile("and-kotlin-navigation","AppNavigation.kt","Navigation graph"),
        explorerFile("and-kotlin-theme","Theme.kt","Material theme"),
        explorerFile("and-kotlin-network","ApiService.kt","Network service interface"),
        explorerFile("and-kotlin-gradle","build.gradle.kts","Gradle Kotlin DSL"),
        explorerFile("and-kotlin-manifest","AndroidManifest.xml","App manifest")
      ]),
      explorerFolder("android-java","Java","Native Android · Java and XML layouts",[
        explorerFile("and-java-main","MainActivity.java","Activity entry point"),
        explorerFile("and-java-app","MainApplication.java","Application class"),
        explorerFile("and-java-fragment","HomeFragment.java","UI fragment"),
        explorerFile("and-java-adapter","ItemAdapter.java","RecyclerView adapter"),
        explorerFile("and-java-model","Motorcycle.java","Data model"),
        explorerFile("and-java-database","DatabaseHelper.java","SQLite helper"),
        explorerFile("and-java-layout","activity_main.xml","Android layout"),
        explorerFile("and-java-values","strings.xml","String resources"),
        explorerFile("and-java-gradle","build.gradle","Gradle build file"),
        explorerFile("and-java-manifest","AndroidManifest.xml","App manifest")
      ]),
      explorerFolder("android-flutter","Dart / Flutter","Cross-platform mobile application",[
        explorerFile("and-dart-main","main.dart","Flutter entry point"),
        explorerFile("and-dart-home","home_page.dart","Home screen"),
        explorerFile("and-dart-model","app_model.dart","Application data model"),
        explorerFile("and-dart-router","app_router.dart","Navigation routes"),
        explorerFile("and-dart-provider","app_provider.dart","State management"),
        explorerFile("and-dart-api","api_client.dart","REST API client"),
        explorerFile("and-dart-widget","custom_button.dart","Reusable widget"),
        explorerFile("and-dart-test","widget_test.dart","Widget test"),
        explorerFile("and-dart-pubspec","pubspec.yaml","Flutter dependencies")
      ]),
      explorerFolder("android-react-native","TypeScript / React Native","Cross-platform mobile application",[
        explorerFile("and-rn-app","App.tsx","React Native app entry"),
        explorerFile("and-rn-screen","HomeScreen.tsx","Application screen"),
        explorerFile("and-rn-navigation","RootNavigator.tsx","Navigation setup"),
        explorerFile("and-rn-store","appStore.ts","Application state"),
        explorerFile("and-rn-api","api.ts","API client"),
        explorerFile("and-rn-types","types.ts","Type definitions"),
        explorerFile("and-rn-test","App.test.tsx","Component tests"),
        explorerFile("and-rn-package","package.json","Node dependencies"),
        explorerFile("and-rn-config","app.json","Application configuration")
      ]),
      explorerFolder("android-cpp","C++ / Android NDK","Native C++ modules and JNI integration",[
        explorerFile("and-cpp-native","native-lib.cpp","Native implementation"),
        explorerFile("and-cpp-header","native-lib.h","Native declarations"),
        explorerFile("and-cpp-jni","jni_bridge.cpp","JNI bridge"),
        explorerFile("and-cpp-cmake","CMakeLists.txt","Native build configuration"),
        explorerFile("and-cpp-gradle","build.gradle.kts","Android Gradle configuration")
      ]),
      explorerFolder("android-testing","Testing & Build","Android test suites and build configuration",[
        explorerFile("and-test-unit","ExampleUnitTest.kt","Local unit test"),
        explorerFile("and-test-instrumented","ExampleInstrumentedTest.kt","Device test"),
        explorerFile("and-test-proguard","proguard-rules.pro","Release shrinker rules"),
        explorerFile("and-test-settings","settings.gradle.kts","Gradle project settings"),
        explorerFile("and-test-ci","android.yml","CI build workflow")
      ])
    ]),
    explorerFolder("source-windows","Windows Projects","Desktop software, utilities and Windows automation",[
      explorerFolder("windows-csharp","C# / .NET","Windows desktop · WPF / WinUI / .NET",[
        explorerFile("win-cs-program","Program.cs","Application entry point"),
        explorerFile("win-cs-window","MainWindow.xaml","WPF window layout"),
        explorerFile("win-cs-code","MainWindow.xaml.cs","Window logic"),
        explorerFile("win-cs-viewmodel","MainViewModel.cs","MVVM view model"),
        explorerFile("win-cs-model","AppSettings.cs","Application settings"),
        explorerFile("win-cs-service","FileService.cs","File system service"),
        explorerFile("win-cs-project","DesktopApp.csproj",".NET project file"),
        explorerFile("win-cs-sln","DesktopApp.sln","Solution file")
      ]),
      explorerFolder("windows-cpp","C++","Native Windows desktop application",[
        explorerFile("win-cpp-main","main.cpp","Application entry point"),
        explorerFile("win-cpp-window","MainWindow.cpp","Window implementation"),
        explorerFile("win-cpp-header","MainWindow.h","Window declarations"),
        explorerFile("win-cpp-resource","resource.h","Resource identifiers"),
        explorerFile("win-cpp-cmake","CMakeLists.txt","CMake build configuration")
      ]),
      explorerFolder("windows-python","Python","Python desktop tools and utilities",[
        explorerFile("win-py-main","main.py","Application entry point"),
        explorerFile("win-py-ui","window.py","Desktop UI"),
        explorerFile("win-py-model","models.py","Application models"),
        explorerFile("win-py-db","database.py","Database access"),
        explorerFile("win-py-config","config.json","Application configuration"),
        explorerFile("win-py-requirements","requirements.txt","Python packages"),
        explorerFile("win-py-test","test_main.py","Automated tests")
      ]),
      explorerFolder("windows-java","Java","Java desktop application",[
        explorerFile("win-java-main","Main.java","Application entry point"),
        explorerFile("win-java-frame","MainWindow.java","Swing / JavaFX window"),
        explorerFile("win-java-controller","MainController.java","UI controller"),
        explorerFile("win-java-model","AppModel.java","Application model"),
        explorerFile("win-java-pom","pom.xml","Maven project file")
      ]),
      explorerFolder("windows-electron","TypeScript / Electron","Cross-platform desktop shell for Windows",[
        explorerFile("win-electron-main","main.ts","Electron main process"),
        explorerFile("win-electron-preload","preload.ts","Secure preload bridge"),
        explorerFile("win-electron-renderer","renderer.tsx","Desktop UI"),
        explorerFile("win-electron-store","store.ts","Application state"),
        explorerFile("win-electron-package","package.json","Node project file"),
        explorerFile("win-electron-vite","vite.config.ts","Build configuration")
      ]),
      explorerFolder("windows-powershell","PowerShell","Windows automation and administration scripts",[
        explorerFile("win-ps-build","Build.ps1","Build automation"),
        explorerFile("win-ps-setup","Setup-Environment.ps1","Development environment setup"),
        explorerFile("win-ps-maint","Maintenance.ps1","Local maintenance tasks"),
        explorerFile("win-ps-backup","Backup-Project.ps1","Local project backup"),
        explorerFile("win-ps-check","System-Check.ps1","System information report")
      ])
    ]),
    explorerFolder("source-web","Web Development","Frontend, backend and full-stack web applications",[
      explorerFolder("web-nextjs","Next.js / React / TypeScript","Full-stack React application structure",[
        explorerFile("web-next-layout","app/layout.tsx","Root application layout"),
        explorerFile("web-next-page","app/page.tsx","Home page"),
        explorerFile("web-next-components","components/Header.tsx","Reusable UI component"),
        explorerFile("web-next-dashboard","components/Dashboard.tsx","Dashboard interface"),
        explorerFile("web-next-api","app/api/route.ts","API route handler"),
        explorerFile("web-next-types","types/index.ts","Shared TypeScript types"),
        explorerFile("web-next-style","app/globals.css","Global styles"),
        explorerFile("web-next-config","next.config.ts","Next.js configuration"),
        explorerFile("web-next-package","package.json","Project dependencies")
      ]),
      explorerFolder("web-vue","Vue / Nuxt","Component-based frontend development",[
        explorerFile("web-vue-app","app.vue","Application root"),
        explorerFile("web-vue-page","pages/index.vue","Home page"),
        explorerFile("web-vue-component","components/AppCard.vue","Vue component"),
        explorerFile("web-vue-store","stores/app.ts","State management"),
        explorerFile("web-vue-config","nuxt.config.ts","Nuxt configuration")
      ]),
      explorerFolder("web-angular","Angular","Structured TypeScript web application",[
        explorerFile("web-ng-main","main.ts","Application bootstrap"),
        explorerFile("web-ng-component","app.component.ts","Root component"),
        explorerFile("web-ng-service","app.service.ts","Application service"),
        explorerFile("web-ng-routing","app.routes.ts","Route definitions"),
        explorerFile("web-ng-config","angular.json","Angular workspace")
      ]),
      explorerFolder("web-html","HTML / CSS / JavaScript","Static websites and browser interfaces",[
        explorerFile("web-html-index","index.html","Website entry page"),
        explorerFile("web-html-style","styles.css","Responsive style sheet"),
        explorerFile("web-html-script","app.js","Browser application logic"),
        explorerFile("web-html-assets","assets.json","Asset index"),
        explorerFile("web-html-readme","README.md","Project documentation")
      ]),
      explorerFolder("web-node","Node.js / Express","Backend services and REST APIs",[
        explorerFile("web-node-server","server.ts","HTTP server"),
        explorerFile("web-node-routes","routes/index.ts","API routes"),
        explorerFile("web-node-controller","controllers/user.ts","Request controller"),
        explorerFile("web-node-middleware","middleware/auth.ts","Authentication middleware"),
        explorerFile("web-node-config","config/database.ts","Database configuration"),
        explorerFile("web-node-env",".env.example","Environment variable template")
      ])
    ]),
    explorerFolder("source-backend","Backend & API","Server applications and service development",[
      explorerFolder("backend-python","Python · FastAPI / Django","Python web services and APIs",[
        explorerFile("back-py-main","main.py","Service entry point"),
        explorerFile("back-py-router","routers/api.py","API routes"),
        explorerFile("back-py-schema","schemas.py","Request and response schemas"),
        explorerFile("back-py-model","models.py","Data models"),
        explorerFile("back-py-service","services.py","Business services"),
        explorerFile("back-py-requirements","requirements.txt","Python dependencies")
      ]),
      explorerFolder("backend-php","PHP / Laravel","PHP web application structure",[
        explorerFile("back-php-routes","routes/web.php","Web routes"),
        explorerFile("back-php-api","routes/api.php","API routes"),
        explorerFile("back-php-controller","app/Http/Controllers/Controller.php","Controller"),
        explorerFile("back-php-model","app/Models/User.php","Eloquent model"),
        explorerFile("back-php-migration","database/migrations/create_users_table.php","Database migration"),
        explorerFile("back-php-composer","composer.json","Composer dependencies")
      ]),
      explorerFolder("backend-go","Go","Go service and API project",[
        explorerFile("back-go-main","main.go","Service entry point"),
        explorerFile("back-go-handler","handler.go","HTTP handlers"),
        explorerFile("back-go-model","model.go","Data structures"),
        explorerFile("back-go-module","go.mod","Go module definition"),
        explorerFile("back-go-test","handler_test.go","Unit tests")
      ]),
      explorerFolder("backend-rust","Rust","Rust service and systems project",[
        explorerFile("back-rust-main","main.rs","Application entry point"),
        explorerFile("back-rust-lib","lib.rs","Library module"),
        explorerFile("back-rust-config","config.rs","Configuration module"),
        explorerFile("back-rust-cargo","Cargo.toml","Cargo manifest")
      ])
    ]),
    explorerFolder("source-game-dev","Game Development","Game prototypes, gameplay systems and engine projects",[
      explorerFolder("gamedev-unity","Unity / C#","Unity game project structure",[
        explorerFile("gd-unity-player","PlayerController.cs","Player movement"),
        explorerFile("gd-unity-camera","CameraController.cs","Camera behaviour"),
        explorerFile("gd-unity-enemy","EnemyAI.cs","Enemy logic"),
        explorerFile("gd-unity-game","GameManager.cs","Game state manager"),
        explorerFile("gd-unity-scene","MainScene.unity","Game scene"),
        explorerFile("gd-unity-project","ProjectSettings.asset","Project settings")
      ]),
      explorerFolder("gamedev-unreal","Unreal Engine / C++","Unreal Engine gameplay modules",[
        explorerFile("gd-ue-character","MyCharacter.cpp","Character implementation"),
        explorerFile("gd-ue-header","MyCharacter.h","Character declarations"),
        explorerFile("gd-ue-mode","MyGameMode.cpp","Game mode"),
        explorerFile("gd-ue-build","MyGame.Build.cs","Module build rules"),
        explorerFile("gd-ue-config","DefaultEngine.ini","Engine configuration")
      ]),
      explorerFolder("gamedev-godot","Godot / GDScript","Godot game project structure",[
        explorerFile("gd-godot-main","main.tscn","Main scene"),
        explorerFile("gd-godot-player","player.gd","Player script"),
        explorerFile("gd-godot-enemy","enemy.gd","Enemy script"),
        explorerFile("gd-godot-project","project.godot","Project configuration"),
        explorerFile("gd-godot-input","input_map.cfg","Input map")
      ]),
      explorerFolder("gamedev-assets","Game Assets & Design","Reusable game assets and data references",[
        explorerFile("gd-assets-items","items.json","Item catalogue"),
        explorerFile("gd-assets-levels","levels.json","Level definitions"),
        explorerFile("gd-assets-dialogue","dialogue.json","Dialogue data"),
        explorerFile("gd-assets-ui","ui-atlas.png","UI atlas placeholder"),
        explorerFile("gd-assets-readme","README.md","Asset and folder guide")
      ])
    ]),
    explorerFolder("source-data","Database & Data","Database schemas, migrations and data access examples",[
      explorerFolder("data-sql","SQL / PostgreSQL / MySQL","Relational database examples",[
        explorerFile("data-sql-schema","schema.sql","Database schema"),
        explorerFile("data-sql-users","users.sql","User table definition"),
        explorerFile("data-sql-migrations","migrations.sql","Schema migrations"),
        explorerFile("data-sql-seed","seed.sql","Development seed data"),
        explorerFile("data-sql-index","indexes.sql","Index definitions")
      ]),
      explorerFolder("data-sqlite","SQLite / Room","Embedded database examples",[
        explorerFile("data-sqlite-db","app.db","Database placeholder"),
        explorerFile("data-sqlite-schema","schema.sql","SQLite schema"),
        explorerFile("data-sqlite-room","AppDatabase.kt","Room database class"),
        explorerFile("data-sqlite-dao","AppDao.kt","Data access object")
      ]),
      explorerFolder("data-nosql","MongoDB / Redis","Document and in-memory data stores",[
        explorerFile("data-mongo-model","user.model.ts","Document model"),
        explorerFile("data-mongo-seed","seed-data.js","Development seed script"),
        explorerFile("data-redis-cache","cache.ts","Cache access layer"),
        explorerFile("data-redis-config","redis.config.ts","Redis connection config")
      ])
    ]),
    explorerFolder("source-embedded","Embedded & IoT","Microcontroller, electronics and sensor projects",[
      explorerFolder("embedded-arduino","Arduino / C++","Arduino sketches and hardware interfaces",[
        explorerFile("emb-arduino-main","main.ino","Arduino sketch"),
        explorerFile("emb-arduino-sensor","sensor.cpp","Sensor reader"),
        explorerFile("emb-arduino-display","display.cpp","Display driver"),
        explorerFile("emb-arduino-config","platformio.ini","PlatformIO configuration")
      ]),
      explorerFolder("embedded-esp32","ESP32 / MicroPython","ESP32 firmware and connected devices",[
        explorerFile("emb-esp-main","boot.py","MicroPython boot file"),
        explorerFile("emb-esp-app","main.py","Firmware entry point"),
        explorerFile("emb-esp-wifi","wifi_manager.py","Wi-Fi connection helper"),
        explorerFile("emb-esp-sensor","sensor_reader.py","Sensor interface"),
        explorerFile("emb-esp-platform","platformio.ini","Build configuration")
      ])
    ]),
    explorerFolder("source-scripting","Scripts & Automation","Developer utilities, command-line tools and automation",[
      explorerFolder("scripts-python","Python Scripts","Small utilities and automation helpers",[
        explorerFile("scr-py-organizer","file_organizer.py","Folder organisation utility"),
        explorerFile("scr-py-image","image_batch.py","Image processing helper"),
        explorerFile("scr-py-report","generate_report.py","Report generator"),
        explorerFile("scr-py-logging","logging_config.py","Logging configuration"),
        explorerFile("scr-py-requirements","requirements.txt","Script dependencies")
      ]),
      explorerFolder("scripts-shell","Shell / Bash","Linux and macOS shell scripts",[
        explorerFile("scr-sh-install","install.sh","Setup script"),
        explorerFile("scr-sh-backup","backup.sh","Backup helper"),
        explorerFile("scr-sh-deploy","deploy.sh","Deployment script"),
        explorerFile("scr-sh-env","environment.sh","Environment variables")
      ]),
      explorerFolder("scripts-powershell","PowerShell","Windows developer scripts",[
        explorerFile("scr-ps-build","build-all.ps1","Build helper"),
        explorerFile("scr-ps-clean","clean-cache.ps1","Cache cleanup"),
        explorerFile("scr-ps-backup","backup-workspace.ps1","Workspace backup"),
        explorerFile("scr-ps-diagnostics","diagnostics.ps1","Diagnostic report")
      ])
    ]),
    explorerFolder("source-personal-projects","Personal Project Structures","Named project layouts for the hexrut and ZP workspace",[
      explorerFolder("project-hexrut-os","hexrut OS","Next.js · React · TypeScript desktop-style web workspace",[
        explorerFile("proj-hexrut-package","package.json","Project dependencies"),
        explorerFile("proj-hexrut-app","src/app/page.tsx","Main application page"),
        explorerFile("proj-hexrut-content","src/components/desktop/AppContent.tsx","Desktop application content"),
        explorerFile("proj-hexrut-desktop","src/components/desktop/Desktop.tsx","Desktop shell"),
        explorerFile("proj-hexrut-style","src/app/hexrut-v3.css","Workspace theme and styles"),
        explorerFile("proj-hexrut-api","src/app/api/","API route directory"),
        explorerFile("proj-hexrut-config","next.config.ts","Next.js configuration")
      ]),
      explorerFolder("project-zp-engine","ZP MOTOR ENGINE PRO","Android · Kotlin · Jetpack Compose project layout",[
        explorerFile("proj-zp-engine-main","MainActivity.kt","Android entry point"),
        explorerFile("proj-zp-engine-calc","TargetCrCalculator.kt","Target CR calculation screen"),
        explorerFile("proj-zp-engine-model","MotorcycleSpec.kt","Motorcycle specification model"),
        explorerFile("proj-zp-engine-db","MotorcycleDatabase.kt","Editable motorcycle database"),
        explorerFile("proj-zp-engine-history","CalculationHistory.kt","Calculation history"),
        explorerFile("proj-zp-engine-gradle","build.gradle.kts","Gradle configuration")
      ]),
      explorerFolder("project-zp-bill","ZP BILL","Android · Kotlin · Jetpack Compose billing project layout",[
        explorerFile("proj-zp-bill-main","MainActivity.kt","Application entry point"),
        explorerFile("proj-zp-bill-items","ItemCatalog.kt","Workshop item catalogue"),
        explorerFile("proj-zp-bill-invoice","InvoiceScreen.kt","Invoice creation screen"),
        explorerFile("proj-zp-bill-customer","Customer.kt","Customer data model"),
        explorerFile("proj-zp-bill-history","BillHistory.kt","Bill history and search"),
        explorerFile("proj-zp-bill-export","InvoiceExport.kt","Text / PDF export"),
        explorerFile("proj-zp-bill-db","BillDatabase.kt","Local database")
      ]),
      explorerFolder("project-moto-diag","MOTO DIAG","Android · live ECU diagnostic application layout",[
        explorerFile("proj-moto-main","MainActivity.kt","Application entry point"),
        explorerFile("proj-moto-connection","EcuConnection.kt","Diagnostic connection layer"),
        explorerFile("proj-moto-protocol","DiagnosticProtocol.kt","Protocol handling"),
        explorerFile("proj-moto-codes","FaultCodeDatabase.kt","Fault code reference"),
        explorerFile("proj-moto-scan","LiveScannerScreen.kt","Scanner UI"),
        explorerFile("proj-moto-history","ScanHistory.kt","Diagnostic history")
      ]),
      explorerFolder("project-hexrut-detector","hexrut Element Detector","Desktop overlay and detection project layout",[
        explorerFile("proj-detector-main","main.py","Application entry point"),
        explorerFile("proj-detector-overlay","overlay.py","Overlay window logic"),
        explorerFile("proj-detector-ocr","ocr_engine.py","OCR processing module"),
        explorerFile("proj-detector-elements","element_database.json","Element reference data"),
        explorerFile("proj-detector-config","settings.json","User settings"),
        explorerFile("proj-detector-requirements","requirements.txt","Python dependencies")
      ])
    ])
  ])
];

// Turn game catalogue titles into navigable game-directory layouts.
// These are Explorer catalogue structures, not physical game installation files.
function buildGameDirectory(entry:ExplorerFileEntry):ExplorerFolderEntry {
  const base="winpath-"+entry.id;
  const slug=entry.name.split(" · ")[0].replace(/[^A-Za-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,42)||"Game";
  return explorerFolder(
    "game-dir-"+entry.id,
    entry.name,
    "Windows PC game directory · representative layout · "+entry.detail,
    [
      explorerFolder(base+"-binaries","Binaries","Windows executable files and runtime libraries",[
        explorerFolder(base+"-win64","Win64","64-bit Windows game client",[
          explorerFile(base+"-shipping",slug+"-Win64-Shipping.exe","Main Windows game executable · illustrative listing"),
          explorerFile(base+"-launcher",slug+".exe","Game entry executable or launcher · illustrative listing"),
          explorerFile(base+"-steam","steam_api64.dll","Optional Steamworks runtime library"),
          explorerFile(base+"-eos","EOSSDK-Win64-Shipping.dll","Optional Epic Online Services runtime library"),
          explorerFile(base+"-crash","CrashReportClient.exe","Crash reporting utility · engine-dependent")
        ])
      ]),
      explorerFolder(base+"-engine","Engine","Engine runtime and third-party components · varies by game engine",[
        explorerFolder(base+"-engine-bin","Binaries","Engine support binaries",[
          explorerFolder(base+"-engine-thirdparty","ThirdParty","Optional vendor runtime libraries",[
            explorerFile(base+"-oodle","oo2core_9_win64.dll","Oodle compression library · Unreal titles where used"),
            explorerFile(base+"-bink","bink2w64.dll","Bink video runtime · titles where used"),
            explorerFile(base+"-physx","PhysX3_x64.dll","Physics runtime · titles where used")
          ])
        ])
      ]),
      explorerFolder(base+"-content","Content","Maps, textures, audio and packaged game assets",[
        explorerFolder(base+"-paks","Paks","Unreal-style packaged assets · format depends on engine and release",[
          explorerFile(base+"-pak","pakchunk0-Windows.pak","Packaged game assets · Unreal-style example"),
          explorerFile(base+"-ucas","global.ucas","IoStore asset container · where used"),
          explorerFile(base+"-utoc","global.utoc","IoStore container index · where used"),
          explorerFile(base+"-assetreg","AssetRegistry.bin","Asset registry · engine-dependent")
        ]),
        explorerFolder(base+"-assets","Assets","Loose or unpacked content references",[
          explorerFile(base+"-uasset","ExampleAsset.uasset","Unreal asset object · example"),
          explorerFile(base+"-uexp","ExampleAsset.uexp","Unreal asset export data · example"),
          explorerFile(base+"-locres","en-US.locres","Localized text resource · where used")
        ])
      ]),
      explorerFolder(base+"-config","Config","Default engine and game configuration",[
        explorerFile(base+"-engine-ini","DefaultEngine.ini","Default engine configuration · Unreal-style example"),
        explorerFile(base+"-game-ini","DefaultGame.ini","Default game configuration · Unreal-style example"),
        explorerFile(base+"-input-ini","DefaultInput.ini","Default input mappings · where used"),
        explorerFile(base+"-manifest","install-manifest.json","Illustrative install manifest · not an original game manifest")
      ]),
      explorerFolder(base+"-saved","Saved","User settings, save slots, logs and crash reports",[
        explorerFolder(base+"-userconfig","Config","Per-user configuration",[
          explorerFolder(base+"-windowsconfig","Windows","Windows user settings",[
            explorerFile(base+"-video","GameUserSettings.ini","Resolution, quality and display preferences"),
            explorerFile(base+"-engineuser","Engine.ini","User engine settings · where used"),
            explorerFile(base+"-inputuser","Input.ini","Keyboard, mouse and controller bindings")
          ])
        ]),
        explorerFolder(base+"-savegames","SaveGames","Player profiles and save slots",[
          explorerFile(base+"-save1","SaveSlot_01.sav","Save slot listing · placeholder"),
          explorerFile(base+"-save2","Autosave_01.sav","Autosave listing · placeholder"),
          explorerFile(base+"-profile","PlayerProfile.sav","Local profile listing · placeholder")
        ]),
        explorerFolder(base+"-logs","Logs","Runtime and diagnostic logs",[
          explorerFile(base+"-log","Game.log","Runtime log listing · placeholder"),
          explorerFile(base+"-session","Session.log","Session log listing · placeholder"),
          explorerFile(base+"-launcherlog","Launcher.log","Launcher log listing · where used")
        ]),
        explorerFolder(base+"-crashes","Crashes","Crash metadata and dump files",[
          explorerFile(base+"-crashxml","CrashContext.runtime-xml","Crash context metadata · Unreal-style example"),
          explorerFile(base+"-crashdump","Game-Win64-Shipping.dmp","Crash dump listing · placeholder")
        ]),
        explorerFolder(base+"-screens","Screenshots","Captured gameplay images",[
          explorerFile(base+"-screen","Screenshot_2026-12-04.png","Screenshot listing · placeholder")
        ])
      ]),
      explorerFolder(base+"-redist","Redist","Optional runtime installers and support packages",[
        explorerFile(base+"-vc","VC_redist.x64.exe","Microsoft Visual C++ runtime installer · optional"),
        explorerFile(base+"-dx","DXSETUP.exe","DirectX legacy runtime installer · optional"),
        explorerFile(base+"-eac","EasyAntiCheat_Setup.exe","Anti-cheat setup · only for supported titles"),
        explorerFile(base+"-readme","_CommonRedist_README.txt","Runtime dependency notes")
      ]),
      explorerFolder(base+"-mods","Mods","Optional mod and community content directory",[
        explorerFolder(base+"-modpak","~mods","User-installed mod packages · supported titles only",[
          explorerFile(base+"-modreadme","README_Mods.txt","Mod installation notes"),
          explorerFile(base+"-modlist","modlist.txt","Installed mod index · placeholder")
        ])
      ]),
      explorerFile(base+"-version","Build.version","Build metadata listing · engine-dependent"),
      explorerFile(base+"-readme","README_INSTALL.txt","Directory map only; no original game binaries are included")
    ]
  );
}

function buildAndroidGameDirectory(entry:ExplorerFileEntry):ExplorerFolderEntry {
  const base="androidpath-"+entry.id;
  const slug=entry.name.split(" · ")[0].toLowerCase().replace(/[^a-z0-9]+/g,"").slice(0,26)||"game";
  const packageId="com.example."+slug;
  return explorerFolder(
    "games-android-app-"+entry.id,
    entry.name,
    "Android app directory template · "+entry.detail+" · example package ID: "+packageId,
    [
      explorerFolder(base+"-package","Installed APK Package","Package Manager install and split APK references",[
        explorerFile(base+"-base","base.apk","Base application package · catalogue placeholder"),
        explorerFile(base+"-arm64","split_config.arm64_v8a.apk","ARM64 native split · where delivered"),
        explorerFile(base+"-density","split_config.xxhdpi.apk","Screen-density resource split · where delivered"),
        explorerFile(base+"-locale","split_config.en.apk","Language resource split · where delivered"),
        explorerFile(base+"-manifest","AndroidManifest.xml","Manifest view from the APK package"),
        explorerFile(base+"-dex","classes.dex","Dalvik bytecode entry inside the APK")
      ]),
      explorerFolder(base+"-external","Android/data","App-specific external storage · package ID shown is an example",[
        explorerFolder(base+"-external-package",packageId,"/storage/emulated/0/Android/data/"+packageId,[
          explorerFolder(base+"-files","files","Persistent app-specific files",[
            explorerFolder(base+"-gamedata","GameData","Game data and user-created content",[
              explorerFile(base+"-settings","settings.json","Game preferences · example"),
              explorerFile(base+"-account","account_cache.dat","Local account cache · example"),
              explorerFile(base+"-resource","resource_index.bin","Asset index · example")
            ]),
            explorerFolder(base+"-savedata","SaveData","Local progression data · where the game stores it externally",[
              explorerFile(base+"-save","player_save.dat","Local save data listing · example"),
              explorerFile(base+"-profile","profile.json","Player profile listing · example")
            ]),
            explorerFolder(base+"-screenshots","Screenshots","Game screenshots and captures",[
              explorerFile(base+"-screen","Screenshot_2026-12-04.png","Screenshot listing · placeholder")
            ]),
            explorerFolder(base+"-logs","Logs","App-specific diagnostic logs",[
              explorerFile(base+"-log","game-log.txt","Game log listing · placeholder")
            ])
          ]),
          explorerFolder(base+"-cache","cache","Rebuildable external cache",[
            explorerFile(base+"-cache-index","cache_index.bin","Cache index · example"),
            explorerFile(base+"-shader-cache","shader_cache.bin","Shader cache · example")
          ]),
          explorerFolder(base+"-no-backup","no_backup","Files excluded from Android Auto Backup",[])
        ])
      ]),
      explorerFolder(base+"-obb","Android/obb","Legacy expansion-file location · optional, not used by every modern game",[
        explorerFolder(base+"-obb-package",packageId,"/storage/emulated/0/Android/obb/"+packageId,[
          explorerFile(base+"-main-obb","main.1."+packageId+".obb","Legacy main expansion file · example name only"),
          explorerFile(base+"-patch-obb","patch.1."+packageId+".obb","Legacy patch expansion file · where used")
        ])
      ]),
      explorerFolder(base+"-private","App Private Data · Protected","/data/user/0/"+packageId+" · private sandbox; normally not browsable by regular file managers",[
        explorerFolder(base+"-priv-cache","cache","Temporary app cache",[
          explorerFile(base+"-cache-db","cache.db","SQLite cache listing · example")
        ]),
        explorerFolder(base+"-code-cache","code_cache","Optimised code cache managed by Android",[
          explorerFile(base+"-dex-cache","secondary-dexes/","Optimised code cache reference")
        ]),
        explorerFolder(base+"-databases","databases","Private app databases",[
          explorerFile(base+"-main-db","game_data.db","SQLite app database listing · example"),
          explorerFile(base+"-db-journal","game_data.db-wal","SQLite write-ahead log · where used")
        ]),
        explorerFolder(base+"-private-files","files","Persistent private app files",[
          explorerFile(base+"-private-config","user_settings.json","Private configuration listing · example"),
          explorerFile(base+"-private-save","save_data.bin","Private save data listing · example")
        ]),
        explorerFolder(base+"-lib","lib/arm64","Native libraries included by the app",[
          explorerFolder(base+"-arm64-v8a","arm64-v8a","64-bit ARM native library directory",[
            explorerFile(base+"-libgame","libgame.so","Native game library · engine-dependent"),
            explorerFile(base+"-libengine","libengine.so","Native engine library · example")
          ])
        ]),
        explorerFolder(base+"-shared-prefs","shared_prefs","Android SharedPreferences XML files",[
          explorerFile(base+"-prefs",slug+"_preferences.xml","App preferences listing · example")
        ]),
        explorerFolder(base+"-private-no-backup","no_backup","Private files excluded from backup",[])
      ]),
      explorerFolder(base+"-asset-delivery","Play Asset Delivery","Asset packs delivered alongside Android App Bundles · where supported",[
        explorerFolder(base+"-install-time","install-time","Assets installed with the base app",[
          explorerFile(base+"-install-manifest","asset-pack-manifest.json","Asset pack manifest listing · example")
        ]),
        explorerFolder(base+"-fast-follow","fast-follow","Large assets downloaded after installation",[
          explorerFile(base+"-fast-pack","fast_follow_assets.pack","Fast-follow asset pack listing · example")
        ]),
        explorerFolder(base+"-on-demand","on-demand","Optional assets fetched when requested by the game",[
          explorerFile(base+"-on-demand-pack","optional_level_assets.pack","On-demand asset pack listing · example")
        ])
      ]),
      explorerFolder(base+"-engine-examples","Engine-Specific Asset Examples","Only the matching engine layout applies to a given title",[
        explorerFolder(base+"-unity","Unity","Unity-based Android titles · example layout",[
          explorerFile(base+"-unity-data","assets/bin/Data/data.unity3d","Unity data archive reference"),
          explorerFile(base+"-unity-metadata","assets/bin/Data/Managed/Metadata/global-metadata.dat","IL2CPP metadata reference · where used"),
          explorerFile(base+"-unity-lib","lib/arm64-v8a/libunity.so","Unity native runtime · where used")
        ]),
        explorerFolder(base+"-unreal","Unreal Engine","Unreal-based Android titles · example layout",[
          explorerFile(base+"-ue4-lib","lib/arm64-v8a/libUE4.so","Unreal Engine 4 runtime · where used"),
          explorerFile(base+"-unreal-pak","files/UE4Game/GameName/GameName/Content/Paks/pakchunk0-Android_ASTC.pak","Android asset package example"),
          explorerFile(base+"-ue-command","files/UE4Game/UE4CommandLine.txt","Optional command-line configuration")
        ])
      ]),
      explorerFile(base+"-package-note","PACKAGE_ID_NOTE.txt","Package path is illustrative; the real application ID differs by game, publisher and region")
    ]
  );
}

/* Additional defensive cybersecurity archive: 12 folders × 10 files = 120 file entries. */
type CyberArchiveGroup = {id:string;title:string;description:string;files:[string,string][]};
const cyberArchiveGroups:CyberArchiveGroup[] = [
  {id:"asset-governance",title:"Asset Inventory & Governance",description:"Asset ownership, software lifecycle and governance records · defensive templates",files:[
    ["Hardware_Asset_Register.csv","Track authorised devices, owners and lifecycle status"],["Software_Inventory_Register.xlsx","Record approved software and versions"],["Asset_Owner_Matrix.xlsx","Map systems to accountable owners"],["Data_Classification_Matrix.xlsx","Classify information by handling requirement"],["System_Criticality_Assessment.docx","Record business impact and recovery priority"],["Approved_Software_List.md","Maintain a reviewed software catalogue"],["Third_Party_Asset_Register.csv","Track approved vendors and service dependencies"],["Asset_Disposal_Checklist.pdf","Verify secure retirement and data sanitisation"],["Configuration_Ownership_Log.csv","Track ownership of system configurations"],["Quarterly_Asset_Review.md","Review stale, duplicate and unmanaged assets"]
  ]},
  {id:"network-defence",title:"Network Defence & Monitoring",description:"Defensive network visibility, approved device inventory and alert review",files:[
    ["Network_Device_Inventory.csv","List approved routers, switches and endpoints"],["Network_Diagram_Template.drawio","Document trusted network segments"],["Firewall_Change_Register.xlsx","Record approved firewall changes"],["DNS_Resolver_Review.md","Review resolver configuration and ownership"],["VPN_Access_Review.xlsx","Review approved remote-access accounts"],["Wireless_Security_Checklist.pdf","Review Wi-Fi encryption and guest isolation"],["Network_Alert_Triage.md","Triage network monitoring alerts"],["Bandwidth_Baseline.csv","Record normal traffic ranges"],["Network_Configuration_Backup.md","Document secure configuration backups"],["Network_Change_Approval.docx","Record authorisation and rollback plans"]
  ]},
  {id:"endpoint-hardening",title:"Endpoint & OS Hardening",description:"Windows, Linux and workstation protection baselines",files:[
    ["Windows_Workstation_Baseline.md","Document endpoint security settings"],["Linux_Workstation_Baseline.md","Document local host security settings"],["Disk_Encryption_Verification.csv","Track device encryption status"],["Local_Admin_Review.xlsx","Review local administrator membership"],["Endpoint_Update_Status.csv","Track supported OS and patch levels"],["Defender_Status_Review.md","Record endpoint protection health"],["USB_Device_Policy.docx","Define removable-media handling"],["Secure_Boot_Verification.md","Record secure boot configuration"],["Host_Firewall_Review.csv","Review local firewall status"],["Endpoint_Recovery_Checklist.pdf","Prepare recovery and re-enrolment steps"]
  ]},
  {id:"identity-access",title:"Identity & Access Management",description:"Account lifecycle, MFA, least privilege and access reviews",files:[
    ["User_Account_Register.csv","Record approved account identifiers and owners"],["Joiner_Mover_Leaver_Checklist.docx","Manage account lifecycle changes"],["MFA_Enrolment_Register.xlsx","Track MFA rollout without storing secrets"],["Privileged_Access_Review.xlsx","Review elevated permissions"],["Service_Account_Inventory.csv","Document service account owners"],["Access_Recertification_Form.docx","Collect periodic access approval"],["SSO_Configuration_Notes.md","Document single sign-on controls"],["Session_Revocation_Runbook.md","Revoke suspicious sessions"],["Password_Manager_Policy.pdf","Define approved password manager use"],["Dormant_Account_Report.csv","Identify accounts requiring review"]
  ]},
  {id:"cloud-security",title:"Cloud & Infrastructure Security",description:"Cloud configuration review, access control and service resilience",files:[
    ["Cloud_Asset_Inventory.xlsx","List approved cloud resources"],["Cloud_IAM_Review.csv","Review cloud identity and permissions"],["Storage_Access_Checklist.md","Review public and private storage access"],["Cloud_Logging_Baseline.md","Document audit logging requirements"],["Cloud_Network_Segmentation.drawio","Map trusted cloud network boundaries"],["Secret_Rotation_Register.csv","Track secret rotation metadata only"],["Cloud_Backup_Verification.md","Verify backup coverage and restore tests"],["Container_Image_Review.md","Review image provenance and patch status"],["Infrastructure_Change_Log.xlsx","Track approved infrastructure changes"],["Cloud_Incident_Contact_List.md","Record escalation contacts and responsibilities"]
  ]},
  {id:"web-app-defence",title:"Web Application Defence",description:"Secure configuration, headers, authentication and input-handling reviews",files:[
    ["Web_Security_Headers_Audit.csv","Record CSP, HSTS and browser security headers"],["Cookie_Security_Review.md","Review Secure, HttpOnly and SameSite flags"],["Authentication_Flow_Review.docx","Review login and recovery flows"],["Authorisation_Matrix.xlsx","Map roles to permitted actions"],["Input_Validation_Checklist.md","Review server-side input validation"],["Dependency_Review_Register.csv","Track web dependency versions"],["TLS_Configuration_Review.md","Review supported protocol configuration"],["Error_Handling_Review.md","Avoid sensitive data in application errors"],["Upload_Handling_Checklist.pdf","Review safe file-upload controls"],["Web_Release_Security_Gate.docx","Document pre-release security checks"]
  ]},
  {id:"secure-development",title:"Secure Software Development",description:"Defensive coding standards, code review and software supply-chain records",files:[
    ["Secure_Coding_Standard.md","Define safe coding requirements"],["Code_Review_Checklist.md","Review changes for correctness and safety"],["Threat_Model_Template.docx","Record trust boundaries and mitigations"],["Security_Test_Plan.xlsx","Plan authorised application tests"],["Dependency_Lockfile_Review.md","Review dependency lockfiles"],["SBOM_Register.csv","Track software bill of materials"],["Release_Signoff_Form.docx","Record reviewer and release approval"],["Secrets_Scanning_Policy.md","Prevent secrets entering source control"],["Static_Analysis_Triage.csv","Track code-analysis findings"],["Vulnerability_Fix_Verification.md","Record remediation and regression checks"]
  ]},
  {id:"vulnerability-patching",title:"Vulnerability & Patch Management",description:"Advisory tracking, risk prioritisation and remediation verification",files:[
    ["Vulnerability_Register.xlsx","Track findings, owners and status"],["Vendor_Advisory_Log.csv","Record official security advisories"],["Patch_Window_Calendar.ics","Schedule approved maintenance windows"],["Risk_Acceptance_Form.docx","Document time-limited risk acceptance"],["CVSS_Assessment_Guide.pdf","Prioritise remediation by risk"],["Patch_Test_Results.xlsx","Record controlled patch validation"],["Unsupported_Software_List.csv","Track end-of-support components"],["Remediation_SLA_Matrix.md","Define target remediation windows"],["Exception_Expiry_Report.csv","Review expired security exceptions"],["Monthly_Patch_Summary.docx","Summarise patch coverage and gaps"]
  ]},
  {id:"incident-evidence",title:"Incident Response & Evidence",description:"Incident preparation, documentation, containment and lessons learned",files:[
    ["Incident_Intake_Form.docx","Capture initial report and scope"],["Incident_Severity_Matrix.xlsx","Classify incident impact"],["Evidence_Collection_Log.csv","Track evidence references and custody"],["Chain_Of_Custody_Form.docx","Document evidence handling"],["Incident_Timeline.xlsx","Build an investigation timeline"],["Containment_Approval_Record.md","Record authorised containment decisions"],["Recovery_Verification_Checklist.pdf","Verify systems before return to service"],["Stakeholder_Notification_Template.docx","Prepare clear incident communications"],["Post_Incident_Review.docx","Record lessons and improvements"],["Incident_Exercise_Scenario.md","Run a tabletop response exercise"]
  ]},
  {id:"backup-resilience",title:"Backup & Operational Resilience",description:"Backup policy, restore validation and continuity planning",files:[
    ["Backup_Asset_Matrix.xlsx","Map data sets to backup schedules"],["Backup_Retention_Policy.md","Define retention and deletion rules"],["Restore_Test_Register.csv","Track successful restore exercises"],["Offline_Backup_Checklist.pdf","Verify isolated backup copies"],["Recovery_Time_Objectives.xlsx","Document target recovery time"],["Recovery_Point_Objectives.xlsx","Document target recovery point"],["Disaster_Recovery_Runbook.docx","Record recovery responsibilities"],["Business_Continuity_Template.docx","Plan essential service continuity"],["Backup_Encryption_Review.md","Review protection of backup media"],["Quarterly_Recovery_Exercise.md","Record resilience exercise outcomes"]
  ]},
  {id:"privacy-data",title:"Privacy & Data Protection",description:"Data minimisation, retention, privacy requests and safe handling",files:[
    ["Data_Processing_Register.xlsx","Record processing purposes and owners"],["Data_Retention_Schedule.csv","Define retention periods"],["Privacy_Impact_Assessment.docx","Assess privacy risks"],["Data_Subject_Request_Log.csv","Track privacy requests"],["Sensitive_Data_Handling.md","Document approved handling rules"],["Data_Breach_Notification_Checklist.pdf","Record notification decision steps"],["Data_Deletion_Verification.csv","Track verified deletion"],["Encryption_At_Rest_Review.md","Review storage protection"],["Third_Party_Privacy_Review.xlsx","Assess vendor data handling"],["Privacy_Notice_Review.docx","Review clear privacy notices"]
  ]},
  {id:"awareness-policy",title:"Security Awareness & Policies",description:"Training, acceptable use, governance and user awareness",files:[
    ["Acceptable_Use_Policy.docx","Define acceptable system use"],["Security_Awareness_Plan.xlsx","Plan user awareness sessions"],["Phishing_Reporting_Guide.pdf","Explain how users report suspicious messages"],["Remote_Work_Security.md","Document safe remote-work practices"],["Removable_Media_Guidance.md","Explain approved removable-media use"],["Security_Training_Attendance.csv","Track training completion"],["Policy_Exception_Form.docx","Record approved policy exceptions"],["Secure_Travel_Checklist.pdf","Prepare devices for travel"],["New_Starter_Security_Brief.md","Provide onboarding security guidance"],["Annual_Policy_Review.xlsx","Track policy review and approval"]
  ]}
];
hackingCatalogue.children.push(...cyberArchiveGroups.map(group=>
  explorerFolder("hack-archive-"+group.id,group.title,group.description,securityFiles("archive-"+group.id,group.files.map((file,index)=>[String(index+1),file[0],file[1]] as SecurityCatalogRow)))
));


/* Expanded defensive cybersecurity archive: 20 sections × 5 subfolders × 4 file listings
   = 400 file entries, plus 120 folders and one parent folder (521 new entries total).
   Every item is a catalogue placeholder for authorised defensive work; no exploit payloads. */
type CyberDeepTrack = {
  id:string;
  title:string;
  description:string;
  subfolders:string[];
  files:[string,string][];
};
const cyberDeepTracks:CyberDeepTrack[] = [
  {
    id:"soc-siem",title:"01 · SOC Operations & SIEM",description:"Security operations centre procedures, alert triage and SIEM administration",
    subfolders:["SOC Daily Operations","SIEM Use Cases","Alert Triage Queue","Detection Engineering","SOC Metrics & Reporting"],
    files:[["Runbook.md","Document approved SOC workflows and escalation responsibilities"],["Use_Case_Register.csv","Record detection purpose, source and owner"],["Triage_Checklist.md","Review alert context and evidence without altering systems"],["Metrics_Report.xlsx","Track reviewed alerts, response time and coverage"]]
  },
  {
    id:"windows-events",title:"02 · Windows Security & Event Analysis",description:"Windows event review, endpoint baselines, audit policy and Defender administration",
    subfolders:["Windows Event Logs","PowerShell Audit Records","Defender Health Reviews","Group Policy Baselines","Windows Server Hardening"],
    files:[["Event_ID_Reference.csv","Index relevant Windows security event identifiers"],["Log_Review_Checklist.md","Document authorised event-log review steps"],["Policy_Baseline.xlsx","Record expected audit and security policy settings"],["Finding_Report.docx","Summarise observations, impact and remediation owner"]]
  },
  {
    id:"linux-defence",title:"03 · Linux Security & Server Hardening",description:"Linux authentication, services, permissions, audit frameworks and secure server baselines",
    subfolders:["Linux Host Baselines","SSH Configuration Review","Linux Account Audits","Systemd Service Inventory","Linux Audit & Journal Review"],
    files:[["Host_Baseline.md","Document approved Linux configuration requirements"],["Configuration_Inventory.csv","Record packages, services and configuration ownership"],["Audit_Checklist.pdf","Review local accounts, permissions and update status"],["Remediation_Record.xlsx","Track hardening findings and verification"]]
  },
  {
    id:"network-packet",title:"04 · Network Traffic & Packet Analysis",description:"Passive network visibility, protocol inventory and approved traffic analysis",
    subfolders:["Packet Capture Records","Protocol Reference Library","Network Baselines","Traffic Anomaly Review","Network Monitoring Reports"],
    files:[["Capture_Register.csv","Record approved capture scope, custodian and retention"],["Protocol_Review.md","Document protocol purpose and expected behaviour"],["Traffic_Baseline.xlsx","Compare observed traffic with documented normal patterns"],["Analysis_Report.docx","Summarise packet observations from authorised environments"]]
  },
  {
    id:"firewall-vpn",title:"05 · Firewall, VPN & Segmentation",description:"Firewall governance, secure remote access, network zoning and rule lifecycle",
    subfolders:["Firewall Policy Review","VPN Access Governance","Network Zone Design","Firewall Change Control","Remote Access Monitoring"],
    files:[["Rule_Review_Register.xlsx","Record rule owner, purpose, expiry and approval"],["VPN_Access_Audit.csv","Review authorised remote-access identities"],["Segmentation_Diagram.drawio","Map approved trust zones and traffic boundaries"],["Change_Validation.md","Document change tests and rollback verification"]]
  },
  {
    id:"dns-email-web",title:"06 · DNS, Email & Web Protection",description:"DNS integrity, mail security, domain governance and browser protection",
    subfolders:["DNS Security Reviews","Email Authentication","SPF DKIM DMARC Records","Domain & Certificate Inventory","Web Gateway Policies"],
    files:[["DNS_Change_Register.csv","Track approved DNS record changes"],["Email_Domain_Audit.md","Review SPF, DKIM and DMARC configuration"],["Certificate_Inventory.xlsx","Track certificate owner, expiry and renewal"],["Web_Filter_Review.docx","Document approved web gateway policy checks"]]
  },
  {
    id:"endpoint-edr",title:"07 · Endpoint Protection & EDR",description:"Endpoint detection health, device control, telemetry coverage and response readiness",
    subfolders:["EDR Deployment Records","Endpoint Health Checks","Device Control Policies","Application Allowlisting","Endpoint Isolation Procedures"],
    files:[["Coverage_Register.csv","Record managed endpoint and sensor coverage"],["Agent_Health_Report.xlsx","Track endpoint agent health and update status"],["Device_Policy.md","Document approved removable-media controls"],["Isolation_Checklist.pdf","Record authorisation and evidence steps for endpoint isolation"]]
  },
  {
    id:"cloud",title:"08 · Cloud Security & Configuration",description:"Cloud identity, storage exposure, audit logs, network controls and posture reviews",
    subfolders:["Cloud Asset Governance","Cloud IAM Reviews","Object Storage Controls","Cloud Audit Logging","Cloud Security Posture"],
    files:[["Cloud_Asset_Register.csv","Inventory approved cloud resources and owners"],["IAM_Review.xlsx","Review roles, trust relationships and least privilege"],["Storage_Access_Audit.md","Verify intended public and private access boundaries"],["Posture_Findings.docx","Record configuration gaps and remediation status"]]
  },
  {
    id:"containers",title:"09 · Containers, Kubernetes & Supply Chain",description:"Container image governance, cluster hardening and software provenance",
    subfolders:["Container Image Reviews","Kubernetes Baselines","Registry Governance","Software Bill of Materials","Build Pipeline Security"],
    files:[["Image_Approval_Register.csv","Track trusted image source and review status"],["Cluster_Baseline.md","Document approved Kubernetes security settings"],["SBOM_Inventory.spdx","Record software component inventory metadata"],["Pipeline_Security_Checklist.pdf","Review build permissions, artifacts and release controls"]]
  },
  {
    id:"web-app",title:"10 · Web Application Security",description:"Application architecture reviews, secure sessions, input validation and release assurance",
    subfolders:["Web Application Reviews","Session & Cookie Controls","Input Validation Audits","Access Control Reviews","Web Release Assurance"],
    files:[["Architecture_Review.docx","Document trust boundaries and security assumptions"],["Session_Control_Checklist.md","Review session expiry, rotation and cookie flags"],["Input_Handling_Register.csv","Track input validation expectations"],["Release_Signoff.xlsx","Record reviewer approval and outstanding risks"]]
  },
  {
    id:"api-identity",title:"11 · API Security & Identity Integration",description:"API inventory, OAuth/OIDC settings, token lifecycle and service-to-service access",
    subfolders:["API Asset Inventory","OAuth & OIDC Reviews","Token Lifecycle Records","Service Identity Governance","API Gateway Policies"],
    files:[["API_Inventory.csv","Record API owner, purpose and environment"],["OIDC_Configuration_Review.md","Review issuer, audience and approved redirect settings"],["Token_Rotation_Log.xlsx","Track rotation metadata without storing tokens"],["Gateway_Policy_Checklist.pdf","Review authentication, quotas and request validation"]]
  },
  {
    id:"secure-code",title:"12 · Secure Coding & Code Review",description:"Secure development standards, peer review, static analysis and remediation verification",
    subfolders:["Secure Coding Standards","Peer Review Records","Static Analysis Findings","Dependency Hygiene","Security Regression Tests"],
    files:[["Coding_Standard.md","Define project-specific secure coding expectations"],["Review_Checklist.md","Review changes for validation, access and error handling"],["Static_Analysis_Register.csv","Track findings, severity and false-positive rationale"],["Regression_Test_Plan.xlsx","Record security-related regression coverage"]]
  },
  {
    id:"vulnerability",title:"13 · Vulnerability Management & Advisories",description:"Asset exposure review, CVE tracking, patch governance and risk treatment",
    subfolders:["CVE Advisory Tracking","Vulnerability Intake","Risk Prioritisation","Patch Verification","Exception & Risk Acceptance"],
    files:[["CVE_Register.xlsx","Track affected assets, advisory and remediation owner"],["Intake_Record.csv","Record source and validation status of findings"],["Risk_Assessment.md","Document business impact and likelihood"],["Patch_Verification.docx","Record fix validation and closure evidence"]]
  },
  {
    id:"threat-intel",title:"14 · Threat Intelligence & Threat Modelling",description:"Defensive threat context, attack surface ownership, risk scenarios and mitigation planning",
    subfolders:["Threat Intelligence Notes","Threat Actor Context","Threat Modelling Workbooks","Attack Surface Register","Mitigation Tracking"],
    files:[["Intelligence_Reference.md","Summarise trusted public threat advisories"],["Source_Confidence_Log.csv","Record source reliability and collection date"],["Threat_Model.docx","Map assets, trust boundaries and mitigations"],["Mitigation_Register.xlsx","Track prioritised defensive improvements"]]
  },
  {
    id:"malware-triage",title:"15 · Malware Triage & Ransomware Defence",description:"Safe file triage, indicator recording, backup readiness and defensive malware response",
    subfolders:["Suspicious File Intake","Static Indicator Reviews","Malware Behaviour Reports","Ransomware Readiness","Quarantine & Recovery Records"],
    files:[["Sample_Intake_Form.docx","Record source, hash and handling restrictions"],["Hash_Inventory.csv","Store cryptographic hashes and analysis references"],["Behaviour_Observation.md","Document observed indicators without executing samples"],["Recovery_Readiness.xlsx","Track backup and recovery validation"]]
  },
  {
    id:"forensics",title:"16 · Digital Forensics & Evidence Handling",description:"Evidence intake, chain of custody, forensic imaging governance and investigation records",
    subfolders:["Evidence Intake Register","Chain of Custody","Disk & Media Handling","Memory & Timeline Notes","Forensic Case Reports"],
    files:[["Evidence_Register.csv","Assign evidence identifiers and custodians"],["Custody_Form.docx","Record transfers and handling events"],["Acquisition_Checklist.pdf","Document approved evidence preservation controls"],["Case_Timeline.xlsx","Correlate event times and supporting references"]]
  },
  {
    id:"incident",title:"17 · Incident Response & Crisis Coordination",description:"Preparation, detection, containment approval, recovery and post-incident learning",
    subfolders:["Incident Preparation","Incident Classification","Containment Coordination","Recovery Validation","Lessons Learned"],
    files:[["Response_Plan.docx","Define roles, decision paths and communication channels"],["Severity_Matrix.xlsx","Classify incident scope and business impact"],["Action_Log.csv","Record approved actions, owners and timestamps"],["After_Action_Report.md","Document lessons and follow-up improvements"]]
  },
  {
    id:"resilience",title:"18 · Backup, Disaster Recovery & Resilience",description:"Backup controls, immutable copy governance, restore tests and continuity planning",
    subfolders:["Backup Policy Records","Restore Test Evidence","Disaster Recovery Plans","Business Continuity","Resilience Exercise Logs"],
    files:[["Backup_Coverage.csv","Map critical data and systems to backup schedules"],["Restore_Test_Report.docx","Record recovery test results"],["DR_Runbook.md","Document approved disaster recovery sequence"],["Continuity_Exercise.xlsx","Track scenario, participants and improvement actions"]]
  },
  {
    id:"privacy",title:"19 · Privacy, Data Protection & Governance",description:"Data classification, minimisation, retention, privacy requests and governance reviews",
    subfolders:["Data Classification","Retention & Disposal","Privacy Impact Reviews","Data Subject Requests","Third Party Governance"],
    files:[["Classification_Matrix.xlsx","Map data types to approved handling classes"],["Retention_Schedule.csv","Record retention duration and owner"],["Privacy_Impact_Assessment.docx","Assess personal-data processing risks"],["Governance_Review.md","Document controls, exceptions and review dates"]]
  },
  {
    id:"iam-pam",title:"20 · IAM, PAM & Authentication Governance",description:"Identity lifecycle, privileged access reviews, MFA adoption and authentication policy",
    subfolders:["Identity Lifecycle","MFA & Authentication","Privileged Access Reviews","Service Account Governance","Access Recertification"],
    files:[["Identity_Register.csv","Record account owner and lifecycle state"],["MFA_Coverage.xlsx","Track enrolment without recording authentication secrets"],["Privileged_Access_Log.csv","Review approved elevated access and expiry"],["Recertification_Form.docx","Capture periodic access approval decisions"]]
  }
];

const expandedCyberFolder=explorerFolder(
  "hack-expanded-library",
  "Expanded Cybersecurity Library · 500+ Archive",
  "20 defensive domains · 100 organised subfolders · 400 file listings · reference and documentation catalogue",
  cyberDeepTracks.map(track=>
    explorerFolder(
      "hack-deep-"+track.id,
      track.title,
      track.description,
      track.subfolders.map((subfolder,subIndex)=>{
        const slug=subfolder.replace(/[^a-z0-9]+/gi,"_").replace(/^_+|_+$/g,"");
        return explorerFolder(
          "hack-deep-"+track.id+"-"+String(subIndex+1).padStart(2,"0"),
          subfolder,
          subfolder+" · reference documents, checklists, registers and reports",
          track.files.map((file,fileIndex)=>
            explorerFile(
              "hack-deep-file-"+track.id+"-"+String(subIndex+1).padStart(2,"0")+"-"+String(fileIndex+1).padStart(2,"0"),
              slug+"_"+file[0],
              file[1]+" · defensive catalogue template"
            )
          )
        );
      })
    )
  )
);
hackingCatalogue.children.push(expandedCyberFolder);

/* Deep defensive toolkits, investigation branches and redacted sample logs.
   No credential-capture tools, keylogger payloads, password-guessing runners,
   Wi-Fi cracking utilities or real password values are included. */
function findHackingFolder(items:ExplorerEntry[],id:string):ExplorerFolderEntry|null {
  for(const item of items){
    if(item.kind!=="folder")continue;
    if(item.id===id)return item;
    const nested=findHackingFolder(item.children,id);
    if(nested)return nested;
  }
  return null;
}
function addHackingBranch(parentId:string,branch:ExplorerFolderEntry) {
  const parent=findHackingFolder([hackingCatalogue],parentId);
  if(!parent)throw new Error("Cybersecurity catalogue folder not found: "+parentId);
  parent.children.push(branch);
}

/* 01 · Security foundations and account hygiene */
addHackingBranch("hack-basics",explorerFolder(
  "hack-extra-basics-toolkit","Security Basics Tool References","Common defensive tools and safe account-protection references",[
    explorerFolder("hack-extra-basics-password-tools","Password Managers & Account Safety","Tools for storing and protecting credentials without exposing plaintext",securityFiles("x-basics-pw",[
      ["bitwarden","Bitwarden_Team_Vault_Reference.md","Password-manager vault and sharing reference"],
      ["keepassxc","KeePassXC_Local_Vault_Guide.md","Offline password vault setup and backup notes"],
      ["mfa","Microsoft_Authenticator_MFA_Reference.md","Multi-factor authentication enrolment notes"],
      ["passkeys","Passkeys_And_FIDO2_Reference.md","Phishing-resistant authentication overview"],
      ["recovery","Account_Recovery_Checklist.md","Recovery codes and trusted-device review"]
    ])),
    explorerFolder("hack-extra-basics-privacy-tools","Privacy & File Protection","Tools and records for safe data handling",securityFiles("x-basics-privacy",[
      ["veracrypt","VeraCrypt_Encrypted_Volume_Notes.md","Encrypted container usage reference"],
      ["gpg","GnuPG_File_Signing_And_Encryption.md","File encryption and integrity verification"],
      ["7zip","7_Zip_Encrypted_Archive_Guide.md","Encrypted archive handling"],
      ["hash","SHA256_File_Integrity_Reference.md","Verify file integrity with cryptographic hashes"],
      ["privacy-audit","Personal_Privacy_Audit_Checklist.pdf","Review data exposure and privacy settings"]
    ]))
  ]
));

/* 02 · Authorised lab tooling */
addHackingBranch("hack-labs",explorerFolder(
  "hack-extra-lab-workbench","Lab Platforms & Assessment Workbench","Isolated, intentionally vulnerable training platforms and authorised assessment tools",[
    explorerFolder("hack-extra-lab-platforms","Local Training Platforms","Run practice targets only in a disposable local lab",securityFiles("x-lab-platforms",[
      ["juice","OWASP_Juice_Shop_Local_Lab.md","Local web-security training application"],
      ["webgoat","OWASP_WebGoat_Lab_Notes.md","Guided secure coding and web security lessons"],
      ["dvwa","DVWA_Disposable_Lab_Setup.md","Deliberately vulnerable training application for localhost"],
      ["ctfd","CTFd_Practice_Instance_Notes.md","Self-hosted capture-the-flag platform reference"],
      ["vm","VirtualBox_Snapshot_And_Rollback_Guide.md","Isolated VM snapshots and rollback"]
    ])),
    explorerFolder("hack-extra-lab-assessment","Authorised Assessment Tools","Assessment utilities and scope records for systems you own or have written permission to test",securityFiles("x-lab-assessment",[
      ["zap","OWASP_ZAP_Active_Passive_Scan_Guide.md","Use passive checks by default; active tests only on approved lab targets"],
      ["burp","Burp_Suite_Community_Project_Notes.md","Proxy and manual web assessment reference"],
      ["nmap","Nmap_Authorised_Asset_Inventory_Reference.md","Document approved network inventory and service discovery"],
      ["scope","Target_Scope_Allowlist.csv","Explicit hostnames, IP ranges and permitted test windows"],
      ["evidence","Assessment_Evidence_Register.csv","Track findings, timestamps and evidence references"]
    ]))
  ]
));

/* 03 · RAT, spyware and keylogger detection — no surveillance payloads */
addHackingBranch("hack-rat-malware",explorerFolder(
  "hack-extra-rat-toolkit","RAT Detection Toolchain","Defensive endpoint telemetry, persistence review and remote-connection investigation",[
    explorerFolder("hack-extra-rat-tools","RAT Detection Tools","Recognised tools for investigating suspicious remote-access activity",securityFiles("x-rat-tools",[
      ["sysmon","Microsoft_Sysmon_Event_Reference.md","Endpoint process, network and persistence telemetry"],
      ["autoruns","Sysinternals_Autoruns_Review_Guide.md","Review auto-start locations and unexpected persistence"],
      ["procexp","Sysinternals_Process_Explorer_Investigation.md","Inspect process trees, signatures and parent-child relations"],
      ["tcpview","Sysinternals_TCPView_Connection_Review.md","Review active TCP/UDP connections and owning processes"],
      ["defender","Microsoft_Defender_Offline_Scan_Runbook.md","Run endpoint malware scanning and recovery checks"],
      ["wazuh","Wazuh_Endpoint_Detection_Rules_Reference.md","Centralised endpoint telemetry and alert triage"],
      ["velociraptor","Velociraptor_Hunt_Artifact_Index.yaml","Authorised endpoint investigation artifact index"],
      ["osquery","osquery_Persistence_Audit_Queries.sql","Read-only inventory queries for startup items and processes"],
      ["sigma","Sigma_RAT_Behaviour_Detection_Rules.yml","Defensive detection-rule catalogue"],
      ["yara","YARA_RAT_Family_Indicator_Rules.yar","Defensive file-identification rule references"]
    ])),
    explorerFolder("hack-extra-rat-logs","RAT Activity Logs & Evidence","Synthetic, redacted examples for incident response; no live surveillance data",securityFiles("x-rat-logs",[
      ["activity","RAT_Activity_Log_REDACTED.log","Synthetic process and alert timeline; user and host values masked"],
      ["remote","Remote_Access_Connections_REDACTED.csv","Redacted remote-connection event records"],
      ["persistence","Persistence_Change_Log_REDACTED.csv","Synthetic startup and scheduled-task change events"],
      ["network","Unexpected_Outbound_Connections_REDACTED.log","Defensive network alert samples"],
      ["defender","Defender_Alert_History_REDACTED.json","Example endpoint alert records"],
      ["quarantine","Malware_Quarantine_Custody_Log.csv","Quarantine identifiers and evidence custody"],
      ["timeline","RAT_Incident_Timeline_Template.xlsx","Triage, containment and recovery timeline"]
    ])),
    explorerFolder("hack-extra-keylogger","Keylogger Detection & Credential-Theft Defence","Detect unauthorised input capture and protect accounts; no keylogging software is included",[
      explorerFolder("hack-extra-keylogger-tools","Keylogger Detection Tools","Endpoint and application controls used to investigate suspicious input-capture behaviour",securityFiles("x-key-tools",[
        ["sysmon","Sysmon_Process_And_Registry_Monitoring.md","Review process creation and suspicious registry changes"],
        ["autoruns","Autoruns_Input_Hook_Persistence_Review.md","Review unexpected startup entries and persistence"],
        ["defender","Defender_Keylogger_Threat_Detection_Reference.md","Endpoint protection and offline scan guidance"],
        ["wazuh","Wazuh_Credential_Access_Detection_Rules.yml","Defensive endpoint alert rules"],
        ["yara","Keylogger_Indicator_Detection_Template.yar","Defensive file scanning rule template"],
        ["sigma","Keylogger_Behaviour_Sigma_Rules.yml","Behaviour-based detection rule catalogue"],
        ["browser","Browser_Extension_Permission_Audit.md","Review extensions with keyboard or page access"],
        ["mfa","MFA_And_Passkey_Recovery_Guide.md","Protect accounts after suspected credential exposure"]
      ])),
      explorerFolder("hack-extra-keylogger-logs","Keylogger & Password Access Logs","Synthetic redacted records only; plaintext passwords and keystrokes must never be stored",securityFiles("x-key-logs",[
        ["alert","Keylogger_Detection_Alerts_REDACTED.log","Synthetic endpoint detection events; no captured keystrokes"],
        ["credential","Credential_Access_Events_REDACTED.log","Security alerts with account and secret values masked"],
        ["password-audit","Password_Access_Audit_REDACTED.csv","Audit metadata only: actor, event, time and result; no password field"],
        ["exposure","Password_Exposure_Incident_Log_REDACTED.csv","Synthetic exposure case IDs and reset status; no credentials"],
        ["vault","Password_Vault_Access_Audit_REDACTED.log","Vault access metadata and masked user identifiers"],
        ["reset","Password_Reset_And_Session_Revocation_Log.csv","Record reset completion and revoked sessions"],
        ["evidence","Credential_Theft_Evidence_Register.xlsx","Evidence IDs, hash references and custodian only"]
      ])),
      explorerFolder("hack-extra-keylogger-response","Credential Theft Response","Containment and account recovery after suspected keylogger activity",securityFiles("x-key-response",[
        ["isolate","Suspected_Keylogger_Device_Isolation.md","Contain the endpoint and preserve evidence"],
        ["rotate","Credential_Rotation_Priority_List.xlsx","Rotate affected credentials from a clean device"],
        ["sessions","Session_And_Refresh_Token_Revocation.md","Revoke active sessions and tokens"],
        ["mfa","MFA_Reenrolment_Checklist.pdf","Re-establish MFA and passkeys"],
        ["notify","User_Notification_And_Recovery_Template.docx","Communicate confirmed exposure and next steps"]
      ]))
    ])
  ]
));

/* 04 · Brute-force defence and authentication monitoring */
addHackingBranch("hack-bruteforce",explorerFolder(
  "hack-extra-bruteforce-tools","Brute-Force Defensive Toolchain","Tools for detecting repeated login failures, enforcing lockout and protecting authentication",[
    explorerFolder("hack-extra-bruteforce-detect-tools","Detection & SIEM Tools","Defensive monitoring tools; no password-guessing runner is included",securityFiles("x-bf-tools",[
      ["fail2ban","Fail2ban_Jail_Configuration_Review.conf","Review defensive IP-ban and cooldown policies"],
      ["crowdsec","CrowdSec_Scenario_And_Bouncer_Notes.md","Collaborative attack-signal detection and blocking"],
      ["wazuh","Wazuh_Authentication_Detection_Rules.xml","Centralised authentication event detection"],
      ["sigma","Sigma_Brute_Force_Detection_Rules.yml","Portable rules for repeated failed logins"],
      ["sentinel","Microsoft_Sentinel_Authentication_Analytics.md","Authentication anomaly monitoring reference"],
      ["splunk","Splunk_ES_Authentication_Detection_Use_Cases.md","Security monitoring use-case catalogue"],
      ["elastic","Elastic_Security_Authentication_Rules.md","Login anomaly and account-risk detection"],
      ["duo","Duo_MFA_Fraud_Monitoring_Reference.md","MFA fatigue and suspicious push monitoring"]
    ])),
    explorerFolder("hack-extra-bruteforce-policy","Lockout & Rate-Limit Controls","Authentication policy, throttling and account protection",securityFiles("x-bf-policy",[
      ["lockout","Account_Lockout_Threshold_Matrix.xlsx","Approved lockout thresholds, recovery and owner"],
      ["throttle","Login_Rate_Limit_Policy.yaml","Server-side request throttling policy template"],
      ["cooldown","Progressive_Cooldown_Configuration.md","Progressive delays and safe recovery guidance"],
      ["captcha","Risk_Based_Login_Challenge_Policy.md","Step-up challenge criteria"],
      ["mfa","MFA_Enforcement_And_Recovery_Plan.docx","MFA controls and recovery arrangements"],
      ["service","Authentication_Service_Abuse_Casebook.md","Defensive test cases for a local mock login service"]
    ])),
    explorerFolder("hack-extra-bruteforce-logs","Brute-Force & Password Audit Logs","Synthetic, redacted authentication records; no real passwords or hashes",securityFiles("x-bf-logs",[
      ["failed","Authentication_Failure_Samples_REDACTED.log","Synthetic repeated failed-login events"],
      ["spray","Password_Spray_Alert_Log_REDACTED.csv","Account and source fields masked; detection examples only"],
      ["lockout","Account_Lockout_Events_REDACTED.log","Synthetic lockout, unlock and cooldown records"],
      ["stuffing","Credential_Stuffing_Indicators_REDACTED.csv","Detection metadata with secrets omitted"],
      ["mfa","MFA_Fatigue_And_Denial_Alerts_REDACTED.log","Synthetic repeated-prompt alert records"],
      ["password-audit","Password_Policy_Audit_REDACTED.csv","Length-policy and MFA status only; never stores plaintext"],
      ["incident","Authentication_Attack_Incident_Timeline.xlsx","Triage, escalation and recovery record"],
      ["rule-test","Brute_Force_Detection_Rule_Test_Cases.csv","Synthetic event scenarios for defensive rule validation"]
    ]))
  ]
));

/* 05 · Dedicated Wi-Fi security audit category; no password cracking or deauthentication tools. */
hackingCatalogue.children.push(explorerFolder(
  "hack-wifi-security",
  "Wi-Fi Security & Wireless Audit",
  "Wireless asset discovery, WPA2/WPA3 configuration review, rogue access-point detection and defensive monitoring",
  [
    explorerFolder("hack-extra-wifi-inventory","Wireless Survey & Asset Inventory","Passive surveys and approved inventory of networks you own or manage",securityFiles("x-wifi-inventory",[
      ["survey","WiFi_Channel_Survey_Template.xlsx","Record SSID labels, band, channel, signal and authorised owner"],
      ["inventory","Wireless_Access_Point_Inventory.csv","Access-point model, firmware, location and owner"],
      ["coverage","WiFi_Coverage_And_Dead_Zone_Map.drawio","Document coverage areas and approved access points"],
      ["spectrum","WiFi_Spectrum_And_Channel_Review.md","Channel utilisation and interference notes"],
      ["client","Wireless_Client_Inventory_REDACTED.csv","Anonymised client inventory for authorised networks"]
    ])),
    explorerFolder("hack-extra-wifi-config","WPA2/WPA3 Configuration Audit","Router and access-point configuration hardening",securityFiles("x-wifi-config",[
      ["wpa3","WPA3_Personal_Configuration_Checklist.md","Review WPA3-Personal where supported"],
      ["wpa2","WPA2_AES_Compatibility_Review.md","Review WPA2-AES compatibility and migration"],
      ["wps","WPS_Disabled_Verification.csv","Record WPS status and change approval"],
      ["admin","Router_Admin_Password_And_MFA_Policy.md","Secure router administration and unique passwords"],
      ["firmware","Access_Point_Firmware_And_Update_Register.xlsx","Track firmware support and patch status"],
      ["guest","Guest_WiFi_Client_Isolation_Checklist.pdf","Separate guest and trusted devices"],
      ["encryption","Wireless_Encryption_And_Cipher_Review.md","Review supported cipher and configuration"],
      ["network","IoT_And_Guest_Network_Segmentation.drawio","Document wireless VLAN and segmentation"]
    ])),
    explorerFolder("hack-extra-wifi-rogue","Rogue AP & Evil-Twin Detection","Identify suspicious access points and protect users from look-alike networks",securityFiles("x-wifi-rogue",[
      ["rogue","Rogue_Access_Point_Detection_Playbook.md","Compare observed access points with approved inventory"],
      ["evil","Look_Alike_SSID_Investigation_Checklist.pdf","Record suspicious SSID and BSSID observations"],
      ["alerts","Rogue_AP_Alert_Log_REDACTED.csv","Synthetic alerts with identifiers masked"],
      ["deauth","Wireless_Disconnection_Anomaly_Review.log","Synthetic disconnect anomaly events for defenders"],
      ["response","Rogue_Wireless_Network_Incident_Response.md","User notification, containment and escalation"],
      ["evidence","Wireless_Evidence_And_Custody_Register.xlsx","Document authorised passive evidence collection"]
    ])),
    explorerFolder("hack-extra-wifi-tools","Wireless Audit Tools","Passive survey, inventory and packet-analysis tools for networks you own or are authorised to assess",securityFiles("x-wifi-tools",[
      ["kismet","Kismet_Passive_Wireless_Monitoring_Reference.md","Passive wireless discovery and rogue AP monitoring"],
      ["wireshark","Wireshark_Authorised_Packet_Analysis_Notes.md","Inspect authorised traffic captures"],
      ["wifianalyzer","WiFi_Analyzer_Channel_Survey_Guide.md","Mobile channel and signal survey reference"],
      ["netspot","NetSpot_Wireless_Site_Survey_Notes.md","Wireless coverage and site-survey documentation"],
      ["inssider","inSSIDer_Wireless_Inventory_Notes.md","Access-point inventory and channel planning"],
      ["acrylic","Acrylic_WiFi_Audit_Reference.md","Wireless environment survey and configuration review"],
      ["router","Vendor_Router_Security_Dashboard_Reference.md","Use the router vendor's own security and client dashboards"],
      ["windows","Windows_netsh_WLAN_Read_Only_Reference.txt","Read-only view of saved WLAN profile and network metadata"]
    ])),
    explorerFolder("hack-extra-wifi-logs","Wireless Authentication & Event Logs","Synthetic redacted wireless events; no captured handshakes or recovered passwords",securityFiles("x-wifi-logs",[
      ["auth","WiFi_Authentication_Events_REDACTED.log","Synthetic authentication success and failure records"],
      ["client","Wireless_Client_Association_REDACTED.csv","Anonymised client association events"],
      ["ap","Access_Point_Admin_Audit_REDACTED.log","Router setting and administrator audit metadata"],
      ["rogue","Rogue_AP_Observation_Log_REDACTED.csv","SSID/BSSID observations from a controlled lab"],
      ["firmware","Wireless_Firmware_Update_History.csv","Approved firmware update record"],
      ["incident","Wireless_Security_Incident_Timeline.xlsx","Incident triage and recovery timeline"]
    ])),
    explorerFolder("hack-extra-wifi-lab","Wireless Defence Lab","A controlled router and client lab for configuration validation, not password cracking",securityFiles("x-wifi-lab",[
      ["topology","Wireless_Lab_Topology.drawio","Owned router, test clients and isolated guest segment"],
      ["checklist","Wireless_Lab_Authorisation_Checklist.md","Document device ownership and permitted scope"],
      ["baseline","WPA2_WPA3_Lab_Baseline.xlsx","Expected security configuration and verification results"],
      ["tests","Wireless_Segmentation_Test_Cases.csv","Confirm guest isolation and access boundaries"],
      ["report","Wireless_Audit_Report_Template.docx","Findings, risk, evidence and remediation"]
    ]))
  ]
));

/* 06 · Tool and evidence branches for the other major defensive domains */
const extraToolBranches:{
  parent:string;id:string;title:string;description:string;files:SecurityCatalogRow[]
}[]=[
  {parent:"hack-linux-termux",id:"linux-tools",title:"Linux Defensive Toolchain",description:"Host auditing, integrity monitoring and secure administration tools",files:[
    ["lynis","Lynis_Host_Audit_Reference.md","Linux security auditing and hardening review"],["aide","AIDE_File_Integrity_Monitoring.md","Host file-integrity monitoring"],["auditd","Linux_Auditd_Rule_Review.md","Audit framework configuration review"],["journal","Journalctl_Log_Review_Reference.md","Systemd journal review"],["openssh","OpenSSH_Server_Hardening.md","SSH access and key policy"],["osquery","osquery_Linux_Inventory_Queries.sql","Read-only host inventory query references"],["ufw","UFW_Firewall_Review.md","Host firewall policy review"],["updates","Unattended_Security_Updates_Review.md","Security update verification"]
  ]},
  {parent:"hack-exploit",id:"vulnerability-tools",title:"Vulnerability Assessment Toolchain",description:"Defensive vulnerability management and software composition analysis references",files:[
    ["greenbone","Greenbone_OpenVAS_Community_Notes.md","Authenticated vulnerability assessment reference for approved assets"],["nessus","Nessus_Essentials_Assessment_Notes.md","Vulnerability assessment workflow reference"],["trivy","Trivy_Image_And_Dependency_Scan_Notes.md","Container and dependency vulnerability inventory"],["grype","Grype_SBOM_Vulnerability_Review.md","SBOM vulnerability correlation"],["osv","OSV_Scanner_Dependency_Review.md","Open-source dependency advisory review"],["dependencycheck","OWASP_Dependency_Check_Guide.md","Software composition analysis"],["cve","CVE_Enrichment_And_Validation.csv","Advisory and affected-version validation"],["remediation","Vulnerability_Remediation_Tracking.xlsx","Owner, risk, due date and verification"]
  ]},
  {parent:"hack-defacement",id:"integrity-tools",title:"Website Integrity & Recovery Tools",description:"Defensive file-integrity monitoring and clean-site restoration references",files:[
    ["wazuh","Wazuh_File_Integrity_Monitoring.md","Monitor website files for unexpected changes"],["aide","AIDE_Webroot_Integrity_Reference.md","Baseline website file hashes"],["wordpress","WordPress_Security_And_Update_Notes.md","CMS patch and access review"],["wordfence","Wordfence_Alert_Triage_Reference.md","WordPress endpoint protection alert review"],["backup","Website_Backup_Restore_Verification.xlsx","Verify clean backup and restore"],["web-log","Web_Server_Access_And_Error_Log_Review.md","Review web server activity"],["admin","CMS_Admin_Access_Audit.csv","Review privileged CMS access"],["content","Unexpected_Content_Change_Log_REDACTED.csv","Synthetic content integrity alerts"]
  ]},
  {parent:"hack-hijacking",id:"session-tools",title:"Session & Network Threat Monitoring Tools",description:"Defensive detection of session abuse, DNS changes and suspicious network activity",files:[
    ["zeek","Zeek_DNS_And_Connection_Logs_Reference.md","Review network metadata and DNS patterns"],["suricata","Suricata_Network_Alert_Review.md","Triage network intrusion detection alerts"],["sysmon","Sysmon_Network_Connection_Event_Reference.md","Review endpoint network connection events"],["dns","DNS_Resolver_Change_Audit.csv","Track authorised resolver changes"],["tls","TLS_Certificate_Validation_Checklist.md","Verify expected certificates and HTTPS configuration"],["cookies","Session_Cookie_Review_Checklist.md","Review cookie security attributes"],["token","Token_Revocation_Audit_Log.csv","Record session and token revocation"],["incident","Session_Abuse_Alert_Log_REDACTED.csv","Synthetic session-abuse alerts"]
  ]},
  {parent:"hack-network",id:"network-tools",title:"Network Defence Toolchain",description:"Network inventory, passive monitoring and firewall governance references",files:[
    ["wireshark","Wireshark_Passive_Traffic_Analysis.md","Inspect authorised packet captures"],["zeek","Zeek_Network_Security_Monitoring.md","Network metadata and protocol monitoring"],["suricata","Suricata_IDS_Configuration_Review.md","Defensive intrusion detection review"],["nmap","Nmap_Authorised_Inventory_Profile.md","Approved asset and service inventory"],["tcpdump","tcpdump_Passive_Capture_Reference.md","Capture and inspect authorised lab traffic"],["netbox","NetBox_Network_Inventory_Reference.md","Document IP address and infrastructure inventory"],["pfsense","pfSense_Firewall_Configuration_Review.md","Firewall rule and segmentation audit"],["alerts","Network_Defence_Alert_Log_REDACTED.csv","Synthetic alert records with identifiers masked"]
  ]},
  {parent:"hack-forensics",id:"forensics-tools",title:"Digital Forensics Toolchain",description:"Evidence acquisition, artifact triage and forensic timeline tools",files:[
    ["autopsy","Autopsy_Forensic_Case_Notes.md","Forensic case and disk artifact review"],["volatility","Volatility_Memory_Forensics_Reference.md","Memory artifact analysis reference"],["kape","KAPE_Collection_Profile_Notes.md","Authorised triage collection profile reference"],["velociraptor","Velociraptor_Endpoint_Collection_Notes.md","Endpoint evidence collection under approved scope"],["plaso","Plaso_Timeline_Processing_Reference.md","Timeline preparation and correlation"],["timesketch","Timesketch_Investigation_Workflow.md","Collaborative timeline analysis"],["exiftool","ExifTool_Metadata_Review.md","Metadata inspection reference"],["hashdeep","Evidence_Hash_Manifest.csv","Evidence integrity and hash manifest"]
  ]},
  {parent:"hack-ctf",id:"ctf-tools",title:"CTF & Practice Tool References",description:"Legal training platforms and local practice utilities",files:[
    ["pico","picoCTF_Learning_Path_Notes.md","Beginner-friendly cybersecurity exercises"],["portswigger","PortSwigger_Web_Security_Academy_Notes.md","Guided web security learning labs"],["tryhackme","TryHackMe_Lab_Progress_Register.xlsx","Track authorised training room progress"],["htb","Hack_The_Box_Academy_Notes.md","Structured cybersecurity learning path"],["ctfd","CTFd_Local_Instance_Setup.md","Self-hosted training scoreboard reference"],["docker","Docker_Disposable_Lab_Notes.md","Resettable local lab containers"],["writeups","CTF_Writeup_And_Learning_Log.md","Document learning and defensive takeaways"],["scope","Practice_Target_Scope_Register.csv","Track platform, room and permitted targets"]
  ]}
];
for(const item of extraToolBranches){
  addHackingBranch(item.parent,explorerFolder(
    "hack-extra-"+item.id,
    item.title,
    item.description,
    securityFiles("x-"+item.id,item.files)
  ));
}



/* Language-based source archive: 15 language families × 5 projects × 20 file entries = 1,500 file entries.
   The archive is a realistic directory catalogue; filenames are illustrative listings, not claims
   that all source files or release builds are present in this File Explorer demo. */
type SourceProjectFile=[string,string];
type SourceProjectFolder={name:string;description:string;files:SourceProjectFile[]};
type SourceLanguageTrack={
  id:string;
  title:string;
  description:string;
  projects:string[];
  rootFiles:SourceProjectFile[];
  folders:SourceProjectFolder[];
};

const sourceLanguageTracks:SourceLanguageTrack[]=[
  {
    id:"kotlin-android",
    title:"01 · Kotlin / Android Studio",
    description:"Native Android projects · Kotlin, Jetpack Compose, Room, Gradle and Android SDK",
    projects:["ZP MOTOR ENGINE PRO · Engine Tools (2026)","ZP BILL · Workshop Billing (2025)","MOTO DIAG · Live ECU Scanner (2026)","Motorcycle Specification Database (2023)","Jetpack Compose UI Experiments (2021)"],
    rootFiles:[["README.md","Project overview, features and local setup"],["settings.gradle.kts","Gradle multi-module project settings"],["build.gradle.kts","Root Gradle Kotlin DSL build configuration"],["gradle.properties","Gradle JVM and Android build properties"]],
    folders:[
      {name:"app/src/main/java/com/zp/app",description:"Android application source and Jetpack Compose screens",files:[["MainActivity.kt","Android activity entry point"],["AppNavigation.kt","Navigation graph and destinations"],["HomeScreen.kt","Main Compose screen"],["MainViewModel.kt","Screen state and presentation logic"]]},
      {name:"app/src/main/java/com/zp/app/data",description:"Room database, repositories and typed domain models",files:[["AppDatabase.kt","Room database definition"],["AppDao.kt","Data access object"],["AppRepository.kt","Repository and data source boundary"],["MotorcycleEntity.kt","Room entity and column mapping"]]},
      {name:"app/src/test",description:"JVM unit tests and Android UI test references",files:[["MainViewModelTest.kt","ViewModel state tests"],["AppRepositoryTest.kt","Repository behaviour tests"],["EngineCalculatorTest.kt","Engine and compression calculation cases"],["InvoiceCalculatorTest.kt","Invoice total, deposit and balance tests"]]},
      {name:"app/src/main/res · config · build",description:"Android manifest, resources, version catalog and release rules",files:[["AndroidManifest.xml","Application components and permissions"],["strings.xml","Localised application strings"],["libs.versions.toml","Central Gradle dependency version catalogue"],["proguard-rules.pro","Release minification and keep rules"]]}
    ]
  },
  {
    id:"java",
    title:"02 · Java / Spring Boot",
    description:"Java applications · Maven, Spring Boot, REST APIs, JDBC and service architecture",
    projects:["Workshop Service API (2017)","Customer Registry Service (2018)","Inventory Desktop Manager (2020)","Booking & Job Card Backend (2023)","Java Integration Console (2025)"],
    rootFiles:[["README.md","Service overview and local development guide"],["pom.xml","Maven project and dependency manifest"],["mvnw","Maven wrapper launcher reference"],[".gitignore","Java, Maven and IDE build exclusions"]],
    folders:[
      {name:"src/main/java/com/zp/application",description:"Spring Boot entry point, controllers and API response types",files:[["Application.java","Spring Boot application bootstrap"],["HealthController.java","Service health endpoint"],["CustomerController.java","Customer REST controller"],["ApiResponse.java","Standard API response model"]]},
      {name:"src/main/java/com/zp/service",description:"Business services, persistence and domain entities",files:[["CustomerService.java","Customer business rules"],["InvoiceService.java","Invoice and balance operations"],["CustomerRepository.java","Customer persistence repository"],["Customer.java","Customer domain entity"]]},
      {name:"src/test/java/com/zp/application",description:"Unit, repository, controller and integration tests",files:[["CustomerServiceTest.java","Customer service unit tests"],["InvoiceServiceTest.java","Invoice calculation tests"],["CustomerControllerTest.java","Mock MVC controller tests"],["ApplicationIntegrationTest.java","Application context integration tests"]]},
      {name:"src/main/resources · config · docs",description:"Spring profiles, database schema, OpenAPI and deployment notes",files:[["application.yml","Default Spring application configuration"],["application-test.yml","Isolated test profile configuration"],["schema.sql","Development database schema"],["openapi.yaml","REST API contract and endpoint schemas"]]}
    ]
  },
  {
    id:"csharp-dotnet",
    title:"03 · C# / .NET Desktop",
    description:"Windows desktop applications · .NET, WPF, WinUI, MVVM and dependency injection",
    projects:["hexrut Windows Companion (2026)","Desktop Hardware Monitor (2024)","Workshop Invoice Manager (2021)","Windows File Explorer Utility (2018)","Diagnostics Dashboard Client (2015)"],
    rootFiles:[["README.md","Desktop application overview and build instructions"],["DesktopApp.sln","Visual Studio solution"],["Directory.Build.props","Shared .NET build properties"],["global.json","Pinned .NET SDK selection"]],
    folders:[
      {name:"src/DesktopApp",description:"WPF or WinUI application entry and view layer",files:[["App.xaml","Application resources and startup"],["MainWindow.xaml","Main window layout"],["MainWindow.xaml.cs","Window code-behind"],["MainViewModel.cs","Main window view model"]]},
      {name:"src/DesktopApp/Services",description:"Application services, local data and hardware abstractions",files:[["FileService.cs","Local file and directory service"],["SettingsService.cs","User preference persistence"],["HardwareService.cs","Hardware inventory abstraction"],["TelemetryService.cs","System metrics service interface"]]},
      {name:"tests/DesktopApp.Tests",description:"Unit and integration test projects",files:[["MainViewModelTests.cs","View model behaviour tests"],["FileServiceTests.cs","File service tests"],["SettingsServiceTests.cs","Settings persistence tests"],["TelemetryServiceTests.cs","Telemetry mapping tests"]]},
      {name:"build · config · docs",description:"Project manifests, application settings and release guidance",files:[["DesktopApp.csproj",".NET project and package references"],["appsettings.json","Application configuration template"],["app.manifest","Windows application manifest"],["RELEASE_CHECKLIST.md","Packaging and release verification"]]}
    ]
  },
  {
    id:"cpp-native",
    title:"04 · C / C++ Native Development",
    description:"Native utilities · C++20, Win32, CMake, libraries, headers and performance tooling",
    projects:["Game Overlay Renderer (2018)","Native Hardware Telemetry Core (2025)","Image Capture Utility (2021)","Win32 Window Toolkit (2014)","Local File Indexer Engine (2011)"],
    rootFiles:[["README.md","Native project overview and toolchain notes"],["CMakeLists.txt","Top-level CMake project definition"],["CMakePresets.json","Debug and release build presets"],["vcpkg.json","C++ dependency manifest"]],
    folders:[
      {name:"src",description:"Native application entry point and implementation units",files:[["main.cpp","Application entry point"],["Application.cpp","Application lifecycle implementation"],["WindowManager.cpp","Native window management"],["TelemetryCollector.cpp","Hardware metrics collection interface"]]},
      {name:"include",description:"Public headers, interfaces and shared data models",files:[["Application.hpp","Application interface"],["WindowManager.hpp","Window management declarations"],["TelemetryCollector.hpp","Telemetry collector interface"],["SystemSnapshot.hpp","Typed system snapshot structure"]]},
      {name:"tests",description:"Unit tests, fixture data and native integration tests",files:[["ApplicationTests.cpp","Application lifecycle tests"],["WindowManagerTests.cpp","Window behaviour tests"],["TelemetryTests.cpp","Telemetry mapping tests"],["TestFixtures.hpp","Reusable native test fixtures"]]},
      {name:"cmake · config · docs",description:"Compiler settings, formatter rules, CI and technical notes",files:[["toolchain.cmake","Compiler and target toolchain"],[".clang-format","C++ formatting policy"],[".github/workflows/cpp-ci.yml","Build and test CI workflow"],["docs/ARCHITECTURE.md","Native module architecture"]]}
    ]
  },
  {
    id:"python",
    title:"05 · Python / Automation & Data",
    description:"Python tools · automation, OCR, data processing, APIs and defensive utilities",
    projects:["PC Maintenance & Inventory Toolkit (2011)","OCR Workshop Utility (2017)","File Organisation & Backup Tool (2015)","Defensive Log Analysis Workbench (2022)","System Audit Toolkit (2026)"],
    rootFiles:[["README.md","Python project overview and usage guide"],["pyproject.toml","Build system, package metadata and tooling"],["requirements.txt","Pinned runtime dependency reference"],[".python-version","Python interpreter version"]],
    folders:[
      {name:"src/zp_toolkit",description:"Installable Python package and application modules",files:[["__init__.py","Package initialisation"],["main.py","Command-line entry point"],["inventory.py","Read-only system inventory module"],["reporting.py","CSV and JSON report generation"]]},
      {name:"tests",description:"Pytest unit tests, fixtures and parser coverage",files:[["test_inventory.py","System inventory tests"],["test_reporting.py","Report serialization tests"],["test_log_parser.py","Authentication log parser tests"],["conftest.py","Shared fixtures and test configuration"]]},
      {name:"config · scripts",description:"Example configuration, linting and local automation",files:[["settings.example.toml","Non-secret application settings"],["logging.yaml","Structured logging configuration"],[".ruff.toml","Python lint and formatting rules"],["scripts/run_checks.py","Local quality-check runner"]]},
      {name:"docs · data samples",description:"Architecture notes, user guides and sanitised fixtures",files:[["ARCHITECTURE.md","Package architecture and module boundaries"],["USER_GUIDE.md","Command usage and maintenance notes"],["sample_inventory.csv","Synthetic device inventory"],["CHANGELOG.md","Project release history"]]}
    ]
  },
  {
    id:"typescript-nextjs",
    title:"06 · TypeScript / Next.js / React",
    description:"Full-stack TypeScript applications · Next.js, React, Node.js, typed APIs and modern UI",
    projects:["hexrut OS · Personal Workspace (2026)","Media Catalogue Interface (2024)","Personal Portfolio Dashboard (2023)","Workshop Data Portal (2025)","System Telemetry Dashboard (2022)"],
    rootFiles:[["README.md","Application overview and local run instructions"],["package.json","Scripts and JavaScript dependencies"],["pnpm-lock.yaml","Locked package dependency graph"],["tsconfig.json","TypeScript compiler settings"]],
    folders:[
      {name:"src/app",description:"Next.js App Router pages, layouts and server endpoints",files:[["layout.tsx","Root layout and metadata"],["page.tsx","Home page and route composition"],["loading.tsx","Route loading state"],["error.tsx","Route-level error boundary"]]},
      {name:"src/components",description:"Reusable React components and interface composition",files:[["DesktopShell.tsx","Main desktop shell"],["FileExplorer.tsx","File and folder navigation"],["ServerMonitor.tsx","Telemetry dashboard component"],["HardwareProfile.tsx","Hardware information panel"]]},
      {name:"src/lib · types · tests",description:"Typed helpers, data contracts, state and test coverage",files:[["telemetry.ts","Shared telemetry data contract"],["file-system.ts","Explorer tree model and helpers"],["schema.ts","Runtime input validation schemas"],["desktop.test.tsx","Desktop interaction tests"]]},
      {name:"config · CI · docs",description:"Next.js, linting, environment templates and release workflow",files:[["next.config.ts","Next.js runtime configuration"],["eslint.config.mjs","ESLint rules"],[".env.example","Environment variable names without secrets"],[".github/workflows/ci.yml","Type-check, test and build workflow"]]}
    ]
  },
  {
    id:"javascript-electron",
    title:"07 · JavaScript / Electron & Web",
    description:"JavaScript applications · browser interfaces, Electron desktop, Node.js and UI utilities",
    projects:["Interactive Portfolio Workspace (2013)","Electron Desktop Shell (2018)","Browser Utility Collection (2015)","Local Media Library (2020)","Dashboard Widget Pack (2022)"],
    rootFiles:[["README.md","JavaScript project overview"],["package.json","Scripts and npm dependencies"],["package-lock.json","Locked dependency graph"],[".gitignore","Node, build and editor exclusions"]],
    folders:[
      {name:"src/main",description:"Node.js or Electron main-process modules",files:[["main.js","Application bootstrap"],["window-manager.js","Desktop window lifecycle"],["ipc-handlers.js","Validated inter-process message handlers"],["update-service.js","Application update service interface"]]},
      {name:"src/renderer",description:"Browser renderer, UI components and client state",files:[["index.html","Renderer document entry"],["app.js","Browser application entry"],["components.js","Reusable UI components"],["state-store.js","Client-side state management"]]},
      {name:"tests",description:"Node test runner, DOM tests and fixtures",files:[["main.test.js","Main-process tests"],["renderer.test.js","Renderer component tests"],["ipc.test.js","IPC contract tests"],["fixtures.js","Non-sensitive test fixtures"]]},
      {name:"config · build · docs",description:"Bundler, Electron packaging and developer documentation",files:[["vite.config.js","Renderer bundler configuration"],["electron-builder.yml","Desktop packaging configuration"],["eslint.config.js","JavaScript lint rules"],["DEVELOPMENT.md","Build and debugging guide"]]}
    ]
  },
  {
    id:"php-laravel",
    title:"08 · PHP / Laravel",
    description:"PHP web applications · Laravel, Composer, MVC, queues, database migrations and REST",
    projects:["Workshop Billing Portal (2019)","Customer & Job Card Manager (2016)","Parts Inventory Registry (2022)","Guestbook & Member Portal (2013)","Laravel Admin Workspace (2025)"],
    rootFiles:[["README.md","Laravel project setup and application overview"],["composer.json","PHP package manifest and autoload rules"],["artisan","Laravel command-line entry point"],[".env.example","Environment variable template without secrets"]],
    folders:[
      {name:"app/Http/Controllers · Requests",description:"MVC controllers, request validation and API resources",files:[["DashboardController.php","Dashboard request handling"],["InvoiceController.php","Invoice lifecycle endpoints"],["CustomerRequest.php","Validated customer request"],["InvoiceResource.php","API invoice representation"]]},
      {name:"app/Models · Services",description:"Eloquent models, business services and access policies",files:[["Customer.php","Customer model and relationships"],["Invoice.php","Invoice and payment model"],["BillingService.php","Invoice calculation and balance logic"],["InvoicePolicy.php","Invoice access policy"]]},
      {name:"database · routes · tests",description:"Migrations, seeders, routes and PHPUnit feature tests",files:[["create_customers_table.php","Customer table migration"],["create_invoices_table.php","Invoice table migration"],["web.php","Browser route definitions"],["InvoiceFlowTest.php","Invoice creation and payment tests"]]},
      {name:"config · resources · docs",description:"Application configuration, Blade templates and deployment",files:[["app.php","Application configuration"],["database.php","Database connection configuration"],["invoice/index.blade.php","Invoice listing template"],["DEPLOYMENT.md","Environment and release instructions"]]}
    ]
  },
  {
    id:"go",
    title:"09 · Go / Services & CLI",
    description:"Go projects · typed services, command-line applications, concurrency and HTTP APIs",
    projects:["Asset Inventory Service (2018)","Local HTTP API Gateway (2019)","Log Collection Agent (2021)","Backup Catalog Daemon (2023)","Workspace Metrics Relay (2025)"],
    rootFiles:[["README.md","Go application overview"],["go.mod","Go module declaration"],["go.sum","Verified dependency checksums"],["Makefile","Build, test and lint targets"]],
    folders:[
      {name:"cmd",description:"Executable entry points and CLI commands",files:[["server/main.go","HTTP service entry point"],["inventory/main.go","Inventory CLI entry point"],["worker/main.go","Background worker entry point"],["version/version.go","Build version metadata"]]},
      {name:"internal",description:"Private service packages and domain logic",files:[["config/config.go","Configuration loading"],["httpapi/router.go","HTTP route registration"],["service/inventory.go","Inventory business service"],["storage/repository.go","Repository abstraction"]]},
      {name:"pkg · tests",description:"Reusable packages, unit tests and integration tests",files:[["logger/logger.go","Structured logger wrapper"],["models/asset.go","Asset data model"],["service/inventory_test.go","Inventory unit tests"],["httpapi/router_test.go","HTTP handler tests"]]},
      {name:"deploy · config · docs",description:"Runtime configuration, container build and operational notes",files:[["config.example.yaml","Example runtime settings"],["Dockerfile","Multi-stage Go container build"],[".github/workflows/go-ci.yml","Go test and build workflow"],["OPERATIONS.md","Service operations and recovery guide"]]}
    ]
  },
  {
    id:"rust",
    title:"10 · Rust / Systems & Utilities",
    description:"Rust projects · ownership-safe systems programming, Cargo workspaces and CLI tools",
    projects:["File Integrity CLI (2019)","Safe Log Parser Engine (2020)","Desktop Helper Core (2022)","System Resource Collector (2024)","Secure Archive Utility (2026)"],
    rootFiles:[["README.md","Rust project overview and build guide"],["Cargo.toml","Cargo package and dependency manifest"],["Cargo.lock","Resolved dependency versions"],["rust-toolchain.toml","Pinned Rust toolchain channel"]],
    folders:[
      {name:"src",description:"Crate entry points, modules and typed domain logic",files:[["main.rs","Command-line application entry"],["lib.rs","Public library modules"],["config.rs","Configuration and validation"],["engine.rs","Core processing engine"]]},
      {name:"tests",description:"Integration tests, fixtures and golden files",files:[["cli_integration.rs","CLI end-to-end tests"],["config_tests.rs","Configuration parsing tests"],["engine_tests.rs","Core engine tests"],["fixtures.rs","Reusable non-sensitive test fixtures"]]},
      {name:"crates · config",description:"Workspace crates and static-analysis configuration",files:[["common/Cargo.toml","Shared workspace crate manifest"],["storage/Cargo.toml","Storage module manifest"],["clippy.toml","Clippy lint configuration"],["deny.toml","Dependency advisory and licence policy"]]},
      {name:"docs · automation",description:"Architecture notes, benchmarks and continuous integration",files:[["ARCHITECTURE.md","Crate boundaries and ownership model"],["BENCHMARKS.md","Performance test notes"],["SECURITY.md","Responsible vulnerability reporting"],[".github/workflows/rust-ci.yml","Format, lint, test and build workflow"]]}
    ]
  },
  {
    id:"dart-flutter",
    title:"11 · Dart / Flutter",
    description:"Cross-platform mobile and desktop apps · Flutter, Dart, widgets, providers and localisation",
    projects:["Flutter UI Experiments (2018)","Motorcycle Reference App (2020)","Workshop Companion Mobile (2022)","Personal Workspace App (2024)","Cross-Platform Utility Suite (2026)"],
    rootFiles:[["README.md","Flutter project overview and run guide"],["pubspec.yaml","Dart package dependencies and assets"],["pubspec.lock","Resolved package versions"],["analysis_options.yaml","Dart analyzer and lint rules"]],
    folders:[
      {name:"lib",description:"Flutter entry point, screens, widgets and navigation",files:[["main.dart","Flutter application bootstrap"],["app.dart","Root Material application"],["home_screen.dart","Home page widget"],["app_router.dart","Route and navigation configuration"]]},
      {name:"lib/data · services",description:"Models, repositories, local data and service clients",files:[["customer_model.dart","Typed customer model"],["motorcycle_model.dart","Motorcycle reference model"],["app_repository.dart","Application repository"],["local_database.dart","Local persistence adapter"]]},
      {name:"test",description:"Widget, unit and repository test suites",files:[["widget_test.dart","Root widget test"],["home_screen_test.dart","Home screen interaction tests"],["repository_test.dart","Repository tests"],["calculator_test.dart","Calculation test cases"]]},
      {name:"assets · config · docs",description:"Themes, localisation, assets and release notes",files:[["app_theme.dart","Theme definitions"],["app_en.arb","English localisation messages"],["app_ms.arb","Bahasa Melayu localisation messages"],["RELEASE_NOTES.md","Mobile release notes"]]}
    ]
  },
  {
    id:"sql-data",
    title:"12 · SQL / Database Engineering",
    description:"Relational database projects · PostgreSQL, MySQL, SQLite, schema versioning and analytics",
    projects:["Workshop Core Database (2015)","Customer & Invoice Reporting (2017)","Motorcycle Specification Database (2020)","Media Archive Index (2023)","Analytics & Audit Warehouse (2026)"],
    rootFiles:[["README.md","Database project overview and setup guide"],["database.yml","Database environment profile template"],["Makefile","Migration, seed and test targets"],[".gitignore","Database export and local artefact exclusions"]],
    folders:[
      {name:"schema",description:"Relational tables, constraints, views and indexes",files:[["001_create_customers.sql","Customer table and key constraints"],["002_create_invoices.sql","Invoice and payment tables"],["003_create_motorcycles.sql","Motorcycle reference table"],["004_create_indexes.sql","Search and relationship indexes"]]},
      {name:"migrations · seeds",description:"Versioned schema changes and synthetic development data",files:[["V001__initial_schema.sql","Initial database migration"],["V002__invoice_balance.sql","Invoice balance migration"],["seed_customers.sql","Synthetic customer seed rows"],["seed_motorcycles.sql","Sample motorcycle specification rows"]]},
      {name:"queries · procedures",description:"Reports, stored procedures and reusable query definitions",files:[["customer_search.sql","Customer name search query"],["monthly_revenue.sql","Monthly invoice summary"],["invoice_balance_report.sql","Outstanding balance report"],["motorcycle_lookup.sql","Motorcycle specification lookup"]]},
      {name:"tests · docs",description:"Database validation, data dictionary and recovery procedures",files:[["schema_constraints_test.sql","Primary and foreign-key checks"],["report_totals_test.sql","Aggregate calculation validation"],["DATA_DICTIONARY.md","Table and column definitions"],["BACKUP_RESTORE.md","Backup, restore and migration notes"]]}
    ]
  },
  {
    id:"swift-ios",
    title:"13 · Swift / iOS",
    description:"Apple platform projects · Swift, SwiftUI, Swift Package Manager and iOS app architecture",
    projects:["iOS UI Experiments (2016)","Mobile Notes App (2018)","Device Inventory Companion (2021)","Personal Dashboard for iOS (2024)","Media Collection App (2026)"],
    rootFiles:[["README.md","iOS project overview and simulator setup"],["Package.swift","Swift Package manifest"],["Package.resolved","Resolved package dependencies"],["project.yml","Xcode project generation settings"]],
    folders:[
      {name:"Sources/App",description:"SwiftUI application entry, scenes and navigation",files:[["AppEntry.swift","SwiftUI application entry point"],["ContentView.swift","Root view composition"],["RootNavigation.swift","Navigation stack and routes"],["AppState.swift","Observable application state"]]},
      {name:"Sources/Features · Models",description:"Feature screens, domain models and data services",files:[["DashboardView.swift","Dashboard interface"],["ProfileView.swift","Profile screen"],["DeviceModel.swift","Device inventory model"],["DataRepository.swift","Data persistence abstraction"]]},
      {name:"Tests",description:"Swift Testing and XCTest suites",files:[["AppStateTests.swift","Application state tests"],["RepositoryTests.swift","Repository tests"],["DashboardViewTests.swift","Dashboard rendering tests"],["ModelCodingTests.swift","Codable model tests"]]},
      {name:"Resources · config · docs",description:"Assets, property lists, signing and design documentation",files:[["Info.plist","Application bundle configuration"],["Assets.xcassets","Asset catalogue reference"],["PrivacyInfo.xcprivacy","Privacy manifest reference"],["DESIGN_SYSTEM.md","Typography, colour and component guidelines"]]}
    ]
  },
  {
    id:"embedded-c",
    title:"14 · Embedded C / ESP32 & IoT",
    description:"Firmware projects · C, C++, ESP32, Arduino, PlatformIO, sensors and hardware interfaces",
    projects:["Arduino Sensor Monitor (2014)","ESP32 Wi-Fi Controller (2017)","Workshop Telemetry Node (2020)","Environmental Sensor Logger (2023)","IoT Device Management Board (2026)"],
    rootFiles:[["README.md","Firmware project overview and board setup"],["platformio.ini","PlatformIO board and build environments"],["CMakeLists.txt","Embedded build definition"],[".gitignore","Firmware build and generated artefact exclusions"]],
    folders:[
      {name:"src",description:"Firmware entry, task loops and device interfaces",files:[["main.c","Firmware entry point"],["app_task.c","Application task scheduler"],["sensor_driver.c","Sensor driver implementation"],["wifi_manager.c","Wireless connection manager"]]},
      {name:"include",description:"Hardware abstraction, declarations and typed configuration",files:[["app_config.h","Compile-time application settings"],["sensor_driver.h","Sensor interface declarations"],["board_pins.h","Board pin mappings"],["device_state.h","Device state definitions"]]},
      {name:"test · simulator",description:"Host-side tests and hardware simulation fixtures",files:[["test_sensor.c","Sensor conversion tests"],["test_state_machine.c","Device state tests"],["fake_hal.c","Host hardware abstraction mock"],["test_config.h","Unit test configuration"]]},
      {name:"config · hardware · docs",description:"Partition maps, board settings, wiring and firmware notes",files:[["partitions.csv","Flash partition layout"],["sdkconfig.defaults","Default SDK configuration"],["WIRING_DIAGRAM.md","Board and sensor wiring guide"],["FIRMWARE_UPDATE.md","Firmware build and update procedure"]]}
    ]
  },
  {
    id:"shell-automation",
    title:"15 · Shell / PowerShell & Automation",
    description:"Windows and Linux automation · PowerShell, Bash, task runners and deployment scripts",
    projects:["Windows Batch Maintenance Toolkit (2011)","PowerShell System Inventory (2015)","Linux Backup & Rotation Scripts (2018)","Developer Environment Bootstrap (2022)","Release Automation Toolkit (2026)"],
    rootFiles:[["README.md","Automation project overview and execution notes"],["Makefile","Common automation targets"],[".gitignore","Generated reports and temporary files"],["LICENSE","Project licence reference"]],
    folders:[
      {name:"scripts/windows",description:"PowerShell modules, Windows inventory and maintenance scripts",files:[["Get-SystemInventory.ps1","Read-only Windows system inventory"],["Test-ServiceHealth.ps1","Windows service health report"],["Backup-Workspace.ps1","Local workspace backup script"],["New-DevelopmentEnvironment.ps1","Developer tools bootstrap helper"]]},
      {name:"scripts/linux",description:"Bash utilities, log review and Linux maintenance",files:[["system-inventory.sh","Read-only Linux host inventory"],["backup-project.sh","Project archive backup helper"],["rotate-logs.sh","Safe log rotation helper"],["check-services.sh","Service status report"]]},
      {name:"tests · fixtures",description:"Pester, ShellCheck and controlled test fixtures",files:[["SystemInventory.Tests.ps1","Pester inventory tests"],["Backup.Tests.ps1","Backup behaviour tests"],["test_system_inventory.sh","Shell script test harness"],["fixtures/system-info.json","Synthetic system information fixture"]]},
      {name:"config · ci · docs",description:"Shell linting, scheduled automation and usage documentation",files:[[".shellcheckrc","ShellCheck rules"],["PSScriptAnalyzerSettings.psd1","PowerShell analysis rules"],[".github/workflows/script-ci.yml","Script lint and test workflow"],["RUNBOOK.md","Automation operation and rollback notes"]]}
    ]
  }
];

const sourceLanguageArchive=explorerFolder(
  "source-language-archive",
  "Language & Project Archive · 1,500 Files",
  "15 language families · 75 project layouts · 1,500 file listings · structured source, tests, build, configuration and documentation folders",
  sourceLanguageTracks.map(track=>
    explorerFolder(
      "source-language-"+track.id,
      track.title,
      track.description+" · project layout catalogue",
      track.projects.map((project,projectIndex)=>{
        const projectId="source-project-"+track.id+"-"+(projectIndex+1);
        return explorerFolder(
          projectId,
          project,
          track.title.split(" · ").slice(1).join(" · ")+" · archive structure example · 20 file entries",
          [
            ...track.rootFiles.map((file,fileIndex)=>
              explorerFile("source-file-"+track.id+"-"+(projectIndex+1)+"-root-"+(fileIndex+1),file[0],file[1]+" · project root listing")
            ),
            ...track.folders.map((group,groupIndex)=>
              explorerFolder(
                "source-dir-"+track.id+"-"+(projectIndex+1)+"-"+(groupIndex+1),
                group.name,
                group.description,
                group.files.map((file,fileIndex)=>
                  explorerFile("source-file-"+track.id+"-"+(projectIndex+1)+"-"+(groupIndex+1)+"-"+(fileIndex+1),file[0],file[1]+" · illustrative source archive entry")
                )
              )
            )
          ]
        );
      })
    )
  )
);
const sourceRoot=explorerTree.find((item):item is ExplorerFolderEntry=>item.kind==="folder"&&item.id==="source-code");
if(sourceRoot) sourceRoot.children.push(sourceLanguageArchive);

/* Country shelves follow the 13 country groups requested for the Movies catalogue.
   Titles and years are catalogue metadata; badge values are illustrative status labels. */
const moviesRoot=explorerTree.find((item):item is ExplorerFolderEntry=>item.kind==="folder"&&item.id==="movies");
if(moviesRoot) moviesRoot.children.push(
  movieCollection("movies-country-china","China","Chinese-language cinema catalogue",[
    ["cn-nezha2","Ne Zha 2",2025,"Animation","MALAYSUB"],["cn-wandering-earth2","The Wandering Earth 2",2023,"Sci-Fi","MALAYSUB"],["cn-creation-gods","Creation of the Gods I: Kingdom of Storms",2023,"Fantasy","CATALOGUE"],["cn-full-river-red","Full River Red",2023,"Mystery","CATALOGUE"],["cn-hi-mom","Hi, Mom",2021,"Comedy","CATALOGUE"],["cn-battle-lake","The Battle at Lake Changjin",2021,"War","CATALOGUE"],["cn-detective3","Detective Chinatown 3",2021,"Comedy","CATALOGUE"],["cn-wandering-earth","The Wandering Earth",2019,"Sci-Fi","CATALOGUE"]
  ]),
  movieCollection("movies-country-indonesia","Indonesia","Indonesian-language cinema catalogue",[
    ["id-mangkujiwo2","Mangkujiwo 2",2023,"Horror","MALAYSUB"],["id-mangkujiwo","Mangkujiwo",2020,"Horror","MALAYSUB"],["id-badut-gendong","Badut Gendong",2026,"Horror","MALAYSUB"],["id-comic8","Comic 8",2014,"Comedy","MALAYSUB"],["id-mumun","Mumun",2022,"Horror","MALAYSUB"],["id-lembayung","Lembayung",2024,"Horror","MALAYSUB"],["id-sekawan2","Sekawan Limo 2",2026,"Comedy","MALAYSUB"],["id-sekawan","Sekawan Limo",2024,"Comedy","MALAYSUB"],["id-yuni","Yuni",2021,"Drama","MALAYSUB"],["id-samawa","Samawa",2025,"Drama","MALAYSUB"],["id-sobat-ambyar","Sobat Ambyar",2021,"Romance","MALAYSUB"],["id-air-mata-buaya","Air Mata Buaya",2026,"Drama","MALAYSUB"]
  ]),
  movieCollection("movies-country-south-korea","South Korea","South Korean cinema catalogue",[
    ["kr-intern","The Intern",2026,"Drama","MALAYSUB"],["kr-yellow-sea","The Yellow Sea",2010,"Crime","MALAYSUB"],["kr-spies","The Spies",2012,"Action","MALAYSUB"],["kr-train-busan","Train to Busan",2016,"Thriller","CATALOGUE"],["kr-gangster-cop","The Gangster, the Cop, the Devil",2019,"Action","CATALOGUE"],["kr-parasite","Parasite",2019,"Drama","CATALOGUE"],["kr-decision","Decision to Leave",2022,"Mystery","CATALOGUE"],["kr-12-12","12.12: The Day",2023,"Drama","CATALOGUE"],["kr-exhuma","Exhuma",2024,"Horror","CATALOGUE"]
  ]),
  movieCollection("movies-country-taiwan","Taiwan","Taiwanese cinema catalogue",[
    ["tw-double-happiness","Double Happiness",2026,"Comedy","MALAYSUB"],["tw-pig-snake-pigeon","The Pig, the Snake and the Pigeon",2023,"Crime","CATALOGUE"],["tw-gatao2","Gatao 2: Rise of the King",2018,"Action","CATALOGUE"],["tw-a-sun","A Sun",2019,"Drama","CATALOGUE"],["tw-sadness","The Sadness",2021,"Horror","CATALOGUE"],["tw-man-in-love","Man in Love",2021,"Romance","CATALOGUE"],["tw-detention","Detention",2019,"Horror","CATALOGUE"],["tw-godspeed","Godspeed",2016,"Comedy","CATALOGUE"]
  ]),
  movieCollection("movies-country-vietnam","Vietnam","Vietnamese cinema catalogue",[
    ["vn-love-barista","Love Barista",2025,"Romance","MALAYSUB"],["vn-domino","Domino",2024,"Action","MALAYSUB"],["vn-battle-fists","Battle of the Fists",2021,"Action","MALAYSUB"],["vn-blood-karma","Blood Karma",2022,"Thriller","MALAYSUB"],["vn-bunny","Bunny!!",2026,"Comedy","MALAYSUB"],["vn-fish-fists","Fish, Fists and Ambergris",2025,"Drama","MALAYSUB"],["vn-last-egg","The Last Egg",2016,"Comedy","MALAYSUB"],["vn-ghost-hospital","Ghost Hospital",2016,"Horror","MALAYSUB"],["vn-4-rascals","The 4 Rascals",2025,"Comedy","MALAYSUB"],["vn-muoi","Muoi: The Curse Returns",2023,"Horror","MALAYSUB"],["vn-ghost-father","Ghost Father",2019,"Horror","MALAYSUB"],["vn-last-wife","The Last Wife",2023,"Drama","MALAYSUB"]
  ]),
  movieCollection("movies-country-english","English","English-language cinema catalogue",[
    ["en-running-man","The Running Man",2025,"Action","MALAYSUB"],["en-now-you-see","Now You See Me: Now You Don't",2025,"Thriller","MALAYSUB"],["en-send-help","Send Help",2026,"Thriller","MALAYSUB"],["en-odyssey","The Odyssey",2026,"Adventure","MALAYSUB"],["en-project-hail","Project Hail Mary",2026,"Sci-Fi","MALAYSUB"],["en-hoppers","Hoppers",2026,"Animation","MALAYSUB"],["en-apex","Apex",2026,"Thriller","MALAYSUB"],["en-crime101","Crime 101",2026,"Crime","MALAYSUB"],["en-primate","Primate",2026,"Horror","MALAYSUB"],["en-mutiny","Mutiny",2026,"Action","MALAYSUB"]
  ]),
  movieCollection("movies-country-italy","Italy","Italian cinema catalogue",[
    ["it-best-youth","The Best of Youth",2003,"Drama","MALAYSUB"],["it-you-me-us","You, Me, Us",2026,"Romance","MALAYSUB"],["it-you-me-tuscany","You, Me & Tuscany",2026,"Romance","MALAYDUB"],["it-dante","In the Hand of Dante",2026,"Drama","MALAYSUB"],["it-no-place-single","No Place to Be Single",2026,"Comedy","MALAYSUB"],["it-hind-rajab","The Voice of Hind Rajab",2025,"Drama","CATALOGUE"],["it-big-fake","The Big Fake",2025,"Crime","MALAYSUB"],["it-zoolander","Zoolander 2",2016,"Comedy","MALAYSUB"],["it-equalizer3","The Equalizer 3",2023,"Action","MALAYSUB"],["it-ferrari","Ferrari",2023,"Biography","CATALOGUE"],["it-rob-mussolini","Robbing Mussolini",2022,"Crime","MALAYSUB"],["it-love-scam","The Love Scam",2024,"Comedy","MALAYSUB"]
  ]),
  movieCollection("movies-country-malaysia","Malaysia","Malaysian cinema catalogue",[
    ["my-tikus","Tikus!",2026,"Comedy","WEB-DL"],["my-keris","The Keris",2026,"Action","WEB-DL"],["my-chelot","Chelot",2026,"Drama","WEB-DL"],["my-kong-tao","Kong Tao",2026,"Horror","MALAYSUB"],["my-badut","Badut Gendong",2026,"Horror","MALAYSUB"],["my-khadam","Khadam",2026,"Horror","MALAYSUB"],["my-family-hama","Keluarga Suami Adalah Hama",2026,"Comedy","MALAYSUB"],["my-furious","The Furious: Pertaruhan Maruah",2026,"Action","WEB-DL"],["my-6-jilake","6 Jilake",2025,"Comedy","WEB-DL"],["my-tuhan","Tuhan, Benarkah Kau Mendengarku?",2026,"Drama","MALAYSUB"],["my-polong","Polong",2026,"Horror","WEB-DL"],["my-malaikat","Malaikat Malam",2026,"Action","WEB-DL"]
  ]),
  movieCollection("movies-country-thailand","Thailand","Thai cinema catalogue",[
    ["th-how-millions","How to Make Millions Before Grandma Dies",2024,"Drama","CATALOGUE"],["th-bad-genius","Bad Genius",2017,"Thriller","CATALOGUE"],["th-medium","The Medium",2021,"Horror","CATALOGUE"],["th-pee-mak","Pee Mak",2013,"Comedy","CATALOGUE"],["th-uncle-boonmee","Uncle Boonmee Who Can Recall His Past Lives",2010,"Drama","CATALOGUE"],["th-shutter","Shutter",2004,"Horror","CATALOGUE"],["th-friend-zone","Friend Zone",2019,"Romance","CATALOGUE"],["th-hunger","Hunger",2023,"Drama","CATALOGUE"]
  ]),
  movieCollection("movies-country-india","India","Indian cinema catalogue",[
    ["in-saraswathi","S. Saraswathi",2026,"Drama","MALAYSUB"],["in-karmakhya","Karmakhya",2026,"Drama","MALAYSUB"],["in-hi-smile","Hi :)",2026,"Drama","MALAYSUB"],["in-sardar2","Sardar 2",2026,"Action","MALAYSUB"],["in-ek-din","Ek Din",2026,"Romance","MALAYSUB"],["in-shera","Shera",2026,"Action","MALAYSUB"],["in-babita","Babita Singh Reporting",2026,"Drama","MALAYSUB"],["in-bandar","Bandar",2026,"Drama","MALAYSUB"],["in-alpha","Alpha",2026,"Action","MALAYSUB"],["in-dhurandhar","Dhurandhar: The Revenge",2026,"Action","MALAYSUB"],["in-jana","Jana Nayagan",2026,"Action","MALAYSUB"],["in-chak-de","Chak De! India",2007,"Drama","MALAYSUB"]
  ]),
  movieCollection("movies-country-japan","Japan","Japanese cinema catalogue",[
    ["jp-godzilla-minus","Godzilla Minus One",2023,"Sci-Fi","CATALOGUE"],["jp-shoplifters","Shoplifters",2018,"Drama","CATALOGUE"],["jp-your-name","Your Name",2016,"Animation","CATALOGUE"],["jp-seven-samurai","Seven Samurai",1954,"Action","CATALOGUE"],["jp-rurouni","Rurouni Kenshin: The Final",2021,"Action","CATALOGUE"],["jp-one-cut","One Cut of the Dead",2017,"Comedy","CATALOGUE"],["jp-battle-royale","Battle Royale",2000,"Thriller","CATALOGUE"],["jp-monster","Monster",2023,"Drama","CATALOGUE"]
  ]),
  movieCollection("movies-country-philippines","Philippines","Philippine cinema catalogue",[
    ["ph-balaraw","Balaraw: Blood Island",2026,"Horror","MALAYSUB"],["ph-imperfect","I'mPerfect",2025,"Drama","MALAYSUB"],["ph-midnight-girls","Midnight Girls",2026,"Drama","MALAYSUB"],["ph-us-in-end","Us in the End",2026,"Romance","MALAYSUB"],["ph-almost-us","Almost Us",2026,"Romance","MALAYSUB"],["ph-blood-duty","Blood vs Duty",2026,"Action","MALAYSUB"],["ph-manila-finest","Manila's Finest",2025,"Action","MALAYSUB"],["ph-unmarry","UnMarry",2025,"Drama","MALAYSUB"],["ph-last-beergin","The Last Beergin",2025,"Comedy","MALAYSUB"],["ph-firefly","Firefly",2024,"Drama","CATALOGUE"]
  ]),
  movieCollection("movies-country-turkey","Turkey","Turkish cinema catalogue",[
    ["tr-miracle-cell7","Miracle in Cell No. 7",2019,"Drama","CATALOGUE"],["tr-burning-days","Burning Days",2022,"Thriller","CATALOGUE"],["tr-chokehold","Chokehold",2023,"Thriller","CATALOGUE"],["tr-wild-pear","The Wild Pear Tree",2018,"Drama","CATALOGUE"],["tr-once-anatolia","Once Upon a Time in Anatolia",2011,"Crime","CATALOGUE"],["tr-paper-lives","Paper Lives",2021,"Drama","CATALOGUE"],["tr-last-summer","Last Summer",2021,"Drama","CATALOGUE"],["tr-innocence","Innocence",1997,"Drama","CATALOGUE"]
  ])
);

function organiseGameEntries(entry:ExplorerEntry):ExplorerEntry {
  if(entry.kind==="file") return buildGameDirectory(entry);
  // Android titles are converted with their own APK and app-storage structure.
  if(entry.id==="games-mobile-library") return entry;
  // Mixed classic/era rows stay a title catalogue, not Windows installation folders.
  if(["games-classic","games-2000","games-2010","games-2020","games-2026"].includes(entry.id)) return entry;
  // Keep the separately modelled online client and MMORPG catalogues intact.
  if(entry.id==="online-games"||entry.id==="games-online-mmorpg"||entry.id==="ragnarok-series") return entry;
  return {...entry,children:entry.children.map(organiseGameEntries)};
}

const gamesRoot=explorerTree.find((item):item is ExplorerFolderEntry=>item.kind==="folder"&&item.id==="games");
if(gamesRoot) {
  const organised=gamesRoot.children.map(organiseGameEntries);
  const byId=(id:string)=>organised.find((item):item is ExplorerFolderEntry=>item.kind==="folder"&&item.id===id);
  const online=byId("online-games");
  const onlineMmorpg=byId("games-online-mmorpg");
  const mobile=byId("games-mobile-library");
  const genre=byId("games-genre");
  const ragnarok=genre?.children.find(item=>item.kind==="folder"&&item.id==="ragnarok-series");
  const genreWithoutRagnarok=genre
    ? {...genre,children:genre.children.filter(item=>item.id!=="ragnarok-series")}
    : null;

  const onlineGames=explorerFolder(
    "games-online-root",
    "Online Games",
    "Online clients, MMORPG installations and network game resources",
    [
      ...(online?.children||[]),
      ...(onlineMmorpg?[onlineMmorpg]:[]),
      ...(ragnarok?[ragnarok]:[])
    ]
  );

  const pcCollections=[
    byId("games-pc-library"),
    byId("games-racing-library"),
    byId("games-shooter-library"),
    byId("games-survival-library"),
    byId("games-strategy-library"),
    byId("games-indie-library"),
    genreWithoutRagnarok
  ].filter((item):item is ExplorerFolderEntry=>item!==undefined&&item!==null);

  const windowsGames=explorerFolder(
    "games-windows",
    "Windows Games",
    "Windows PC installation folders, launchers, user data, runtime files and PC game catalogue",
    [
      explorerFolder("games-windows-steam","Steam Library","Typical Steam library layout · D:\\SteamLibrary\\steamapps\\common",[
        explorerFolder("games-windows-steamapps","steamapps","Steam content and installation metadata",[
          explorerFolder("games-windows-common","common","Installed Steam game directories",[
            explorerFolder("games-windows-steam-title","GameName","Example title directory · actual folder name follows the installed game",[
              explorerFile("games-windows-steam-exe","GameName.exe","Windows game executable listing"),
              explorerFolder("games-windows-steam-binaries","Binaries/Win64","64-bit game binaries",[
                explorerFile("games-windows-steam-shipping","GameName-Win64-Shipping.exe","Shipping executable · engine-dependent"),
                explorerFile("games-windows-steam-dll","steam_api64.dll","Steamworks runtime · where used")
              ]),
              explorerFolder("games-windows-steam-content","Content/Paks","Packaged game assets · where used",[
                explorerFile("games-windows-steam-pak","pakchunk0-Windows.pak","Asset archive listing"),
                explorerFile("games-windows-steam-ucas","global.ucas","IoStore data container · where used"),
                explorerFile("games-windows-steam-utoc","global.utoc","IoStore index · where used")
              ])
            ])
          ]),
          explorerFolder("games-windows-downloading","downloading","Temporary download and update staging",[]),
          explorerFolder("games-windows-workshop","workshop/content","Steam Workshop content by App ID",[
            explorerFolder("games-windows-workshop-app","<AppID>","Workshop subscriptions and mod content",[
              explorerFile("games-windows-workshop-acf","appworkshop_<AppID>.acf","Workshop state metadata")
            ])
          ]),
          explorerFolder("games-windows-shader","shadercache","Compiled shader cache by App ID",[])
        ]),
        explorerFile("games-windows-appmanifest","appmanifest_<AppID>.acf","Steam installation manifest · one per installed title"),
        explorerFile("games-windows-libraryfolders","libraryfolders.vdf","Steam library path registry")
      ]),
      explorerFolder("games-windows-epic","Epic Games Launcher","Typical Epic Games installation and manifest locations",[
        explorerFolder("games-windows-epic-install","Epic Games","Installed Epic game folders",[
          explorerFolder("games-windows-epic-title","GameName","Example Epic game install folder",[
            explorerFolder("games-windows-epic-egstore",".egstore","Epic installation metadata",[
              explorerFile("games-windows-epic-manifest","manifests/*.manifest","Install manifest listing · placeholder")
            ]),
            explorerFile("games-windows-epic-exe","GameName.exe","Windows game executable listing")
          ])
        ]),
        explorerFolder("games-windows-epic-programdata","ProgramData/Epic/EpicGamesLauncher/Data/Manifests","Epic Launcher manifest directory",[
          explorerFile("games-windows-epic-item","<CatalogItemId>.item","Launcher catalog metadata")
        ])
      ]),
      explorerFolder("games-windows-install-layout","Windows Game Directory Template","Representative PC game layout · actual paths and names differ by publisher and engine",[
        buildGameDirectory(explorerFile("games-windows-example","Sample Windows Game","Windows PC · Unreal-style directory example with optional engine-specific files"))
      ]),
      explorerFolder("games-windows-user-data","Windows User Data & Save Locations","Common locations used by Windows games for profiles, settings and saves",[
        explorerFolder("games-windows-documents","%USERPROFILE%/Documents/My Games","Per-user game settings and saves",[
          explorerFolder("games-windows-doc-title","GameName","Example user data folder",[
            explorerFile("games-windows-doc-config","Config.ini","User configuration listing"),
            explorerFile("games-windows-doc-save","SaveGames/SaveSlot_01.sav","Save game listing"),
            explorerFile("games-windows-doc-screens","Screenshots/","Screenshot directory")
          ])
        ]),
        explorerFolder("games-windows-localapp","%LOCALAPPDATA%","Local machine/user game data · commonly hidden",[
          explorerFolder("games-windows-local-title","Publisher/GameName/Saved","Common Unreal-style save and log location",[
            explorerFile("games-windows-local-settings","Config/Windows/GameUserSettings.ini","Display and graphics settings"),
            explorerFile("games-windows-local-log","Logs/Game.log","Runtime log listing"),
            explorerFile("games-windows-local-dump","Crashes/CrashContext.runtime-xml","Crash metadata listing")
          ])
        ]),
        explorerFolder("games-windows-roaming","%APPDATA%","Roaming profile settings used by some games",[
          explorerFile("games-windows-roaming-prefs","GameName/settings.json","Preference file listing · where used")
        ]),
        explorerFolder("games-windows-savedgames","%USERPROFILE%/Saved Games","Windows Saved Games location used by some titles",[
          explorerFile("games-windows-saved-slot","Publisher/GameName/SaveData.sav","Saved game listing · where used")
        ])
      ]),
      explorerFolder("games-windows-redist","Runtime & Redistributables","Optional dependencies installed or checked by PC games",[
        explorerFile("games-windows-vc","VC_redist.x64.exe","Microsoft Visual C++ runtime installer"),
        explorerFile("games-windows-dx","DXSETUP.exe","Legacy DirectX runtime installer · where needed"),
        explorerFile("games-windows-eac","EasyAntiCheat_EOS_Setup.exe","Anti-cheat setup · supported titles only"),
        explorerFile("games-windows-eos","EOSBootstrapper.exe","Epic Online Services bootstrapper · where used"),
        explorerFile("games-windows-readme","_CommonRedist_README.txt","Dependency and runtime notes")
      ]),
      explorerFolder("games-windows-pc-library","Windows PC Game Catalogue","PC game titles organised into collection folders",pcCollections)
    ]
  );

  const androidApps=(mobile?.children||[])
    .filter((item):item is ExplorerFileEntry=>item.kind==="file")
    .map(buildAndroidGameDirectory);

  const androidGames=explorerFolder(
    "games-android",
    "Android Games",
    "Android game packages, app-specific storage, expansion files and Play Asset Delivery",
    [
      explorerFolder("games-android-installed","Installed Mobile Games","Android game catalogue with representative APK and app-data layouts",androidApps),
      explorerFolder("games-android-storage-map","Android Storage Reference","Common Android package, external-data and protected internal-data locations",[
        explorerFolder("games-android-data-root","/storage/emulated/0/Android/data","App-specific external storage · access varies by Android version",[
          explorerFolder("games-android-data-package","com.example.game","Example package directory · package ID varies by app",[
            explorerFolder("games-android-files","files","Persistent game files",[
              explorerFile("games-android-files-save","save_data.dat","Game save listing · example"),
              explorerFile("games-android-files-config","settings.json","Game settings listing · example")
            ]),
            explorerFolder("games-android-cache","cache","Rebuildable cache directory",[])
          ])
        ]),
        explorerFolder("games-android-obb-root","/storage/emulated/0/Android/obb","Legacy expansion files · optional for modern titles",[
          explorerFolder("games-android-obb-package","com.example.game","Example package OBB folder",[
            explorerFile("games-android-obb-main","main.<version>.com.example.game.obb","Legacy expansion file naming pattern")
          ])
        ]),
        explorerFolder("games-android-private-root","/data/user/0/<package>","Private app sandbox · system-managed and normally inaccessible to other apps",[
          explorerFolder("games-android-private-cache","cache","Temporary app cache",[]),
          explorerFolder("games-android-private-code","code_cache","Optimised code cache",[]),
          explorerFolder("games-android-private-databases","databases","SQLite database files",[]),
          explorerFolder("games-android-private-files","files","Private app files",[]),
          explorerFolder("games-android-private-libs","lib/arm64-v8a","Native shared libraries (.so)",[]),
          explorerFolder("games-android-private-prefs","shared_prefs","XML preferences",[]),
          explorerFolder("games-android-private-backup","no_backup","Files excluded from backup",[])
        ])
      ]),
      explorerFolder("games-android-delivery","Play Asset Delivery","Android App Bundle asset pack delivery modes",[
        explorerFolder("games-android-install-time","install-time","Delivered together with the base installation",[]),
        explorerFolder("games-android-fast-follow","fast-follow","Downloaded after installation",[]),
        explorerFolder("games-android-on-demand","on-demand","Downloaded when the game requests the content",[])
      ]),
      explorerFolder("games-android-note","Package & Engine Notes","Identifiers and asset folders vary between game publishers, regions and engines",[
        explorerFile("games-android-package-note","PACKAGE_ID_NOTE.txt","com.example.* names in this catalogue are illustrative; verify the real package ID on the device"),
        explorerFile("games-android-unity-note","UNITY_LAYOUT_NOTE.txt","Unity titles may use assets/bin/Data, global-metadata.dat and libunity.so"),
        explorerFile("games-android-unreal-note","UNREAL_LAYOUT_NOTE.txt","Unreal titles may use UE4Game/ or UE5 game data, .pak assets and native .so libraries")
      ])
    ]
  );

  const classicIds=["games-classic","games-2000","games-2010","games-2020","games-2026"];
  const classicFolders=classicIds.map(id=>byId(id)).filter((item):item is ExplorerFolderEntry=>item!==undefined);
  const crossPlatformArchive=explorerFolder(
    "games-console-archive",
    "Classic & PC / Console Archive",
    "Historical and cross-platform title catalogue · entries are not assigned a Windows installation layout",
    classicFolders
  );

  gamesRoot.children=[onlineGames,windowsGames,androidGames,crossPlatformArchive];
}

function findExplorerFolder(items:ExplorerEntry[],id:string):ExplorerFolderEntry|null {
  for(const item of items){
    if(item.kind!=="folder")continue;
    if(item.id===id)return item;
    const nested=findExplorerFolder(item.children,id);
    if(nested)return nested;
  }
  return null;
}
function getExplorerContents(path:string[]):ExplorerEntry[] {
  let items=explorerTree;
  for(const id of path){
    const folder=items.find((item):item is ExplorerFolderEntry=>item.kind==="folder"&&item.id===id);
    if(!folder)return [];
    items=folder.children;
  }
  return items;
}
function getExplorerIcon(item:ExplorerEntry) {
  if(item.kind==="folder"){
    if(item.id.startsWith("games-android"))return Smartphone;
    if(item.id.startsWith("source-language-kotlin-android"))return Smartphone;
    if(item.id.startsWith("source-language-sql-data"))return HardDrive;
    if(item.id.startsWith("source-language-embedded-c"))return Cpu;
    if(item.id.startsWith("source-language-shell-automation"))return Code2;
    if(item.id.startsWith("source-language-"))return Code;
    if(item.id.startsWith("movie-")&&item.id.endsWith("-subtitles"))return Captions;
    if(item.id==="movies"||item.id.startsWith("movies-")||item.id.startsWith("movie-"))return Film;
    if(item.id.startsWith("game-dir-")||item.id==="games"||item.id.startsWith("games-")||item.id==="online-games"||item.id.startsWith("online-")||item.id.startsWith("ragnarok-"))return Gamepad2;
    if(item.id==="source-code"||item.id.startsWith("source-")||item.id.startsWith("android-")||item.id.startsWith("windows-")||item.id.startsWith("web-")||item.id.startsWith("backend-")||item.id.startsWith("gamedev-")||item.id.startsWith("project-"))return Code;
    if(item.id==="hacking"||item.id.startsWith("hack-"))return Shield;
    return Folder;
  }
  const n=item.name.toLowerCase();
  if(n.endsWith(".apk"))return Smartphone;
  if(n.endsWith(".exe"))return Monitor;
  if(n.endsWith(".srt")||n.endsWith(".ass")||n.endsWith(".vtt"))return Captions;
  if(n.endsWith(".mkv")||n.endsWith(".mp4")||n.endsWith(".avi")||n.endsWith(".mov"))return Film;
  if(n.endsWith(".mp3")||n.endsWith(".aac")||n.endsWith(".wav")||n.endsWith(".m3u8"))return Radio;
  const sourceExtensions=[
    ".kt",".kts",".java",".gradle",".cs",".csproj",".sln",".props",".targets",".xaml",
    ".cpp",".cc",".cxx",".hpp",".hh",".h",".c",".cmake",".py",".pyi",".pyx",
    ".ts",".tsx",".mts",".cts",".js",".jsx",".mjs",".cjs",".vue",".php",".blade.php",
    ".go",".rs",".toml",".yaml",".yml",".sql",".dart",".swift",".ps1",".psm1",".psd1",
    ".sh",".bash",".zsh",".bat",".cmd",".xml",".json",".jsonc",".ini",".cfg",".conf",
    ".vdf",".acf",".manifest",".properties",".plist",".gradle.kts",".mk",".make",
    ".proto",".graphql",".gql",".html",".css",".scss",".sass",".less",".mdx"
  ];
  if(sourceExtensions.some(ext=>n.endsWith(ext)))return Code;
  if(n.endsWith(".dll")||n.endsWith(".so")||n.endsWith(".pak")||n.endsWith(".ucas")||n.endsWith(".utoc")||n.endsWith(".obb"))return FileText;
  return FileText;
}
function getExplorerIconTone(item:ExplorerEntry) {
  if(item.kind==="folder"){
    if(item.id.startsWith("games-android"))return "game-android";
    if(item.id.startsWith("games-windows"))return "game-windows";
    if(item.id==="movies"||item.id.startsWith("movies-")||item.id.startsWith("movie-"))return "movie";
    if(item.id.startsWith("game-dir-"))return "game";
    if(item.id==="games"||item.id.startsWith("games-")||item.id==="online-games"||item.id.startsWith("online-")||item.id.startsWith("ragnarok-"))return "game";
    if(item.id==="source-code"||item.id.startsWith("source-")||item.id.startsWith("android-")||item.id.startsWith("windows-")||item.id.startsWith("web-")||item.id.startsWith("backend-")||item.id.startsWith("gamedev-")||item.id.startsWith("project-"))return "code";
    if(item.id==="hacking"||item.id.startsWith("hack-"))return "security";
    return "folder";
  }
  const n=item.name.toLowerCase();
  if(n.endsWith(".apk")||n.endsWith(".obb"))return "game-android";
  if(n.endsWith(".exe"))return "game-windows";
  if(n.endsWith(".dll")||n.endsWith(".so")||n.endsWith(".pak")||n.endsWith(".ucas")||n.endsWith(".utoc"))return "game-binary";
  if(n.endsWith(".srt")||n.endsWith(".ass")||n.endsWith(".vtt"))return "subtitle";
  if(n.endsWith(".mkv")||n.endsWith(".mp4")||n.endsWith(".avi")||n.endsWith(".mov"))return "movie";
  if(n.endsWith(".exe"))return "game-windows";
  if(n.endsWith(".dll")||n.endsWith(".so")||n.endsWith(".pak")||n.endsWith(".ucas")||n.endsWith(".utoc"))return "game-binary";
  if([
    ".kt",".kts",".java",".gradle",".cs",".csproj",".sln",".props",".targets",".xaml",
    ".cpp",".cc",".cxx",".hpp",".hh",".h",".c",".cmake",".py",".pyi",".pyx",
    ".ts",".tsx",".mts",".cts",".js",".jsx",".mjs",".cjs",".vue",".php",".blade.php",
    ".go",".rs",".toml",".yaml",".yml",".sql",".dart",".swift",".ps1",".psm1",".psd1",
    ".sh",".bash",".zsh",".bat",".cmd",".xml",".json",".jsonc",".ini",".cfg",".conf",
    ".vdf",".acf",".manifest",".properties",".plist",".gradle.kts",".mk",".make",
    ".proto",".graphql",".gql",".html",".css",".scss",".sass",".less",".mdx"
  ].some(ext=>n.endsWith(ext)))return "code";
  return "file";
}
function ExplorerEmptyState({folder}:{folder:ExplorerFolderEntry|null}) {
  const Icon=folder?getExplorerIcon(folder):FolderOpen;
  const isMovie=folder?.id.startsWith("movie-")||folder?.id==="movies";
  const isAndroid=folder?.id.startsWith("games-android");
  const isWindows=folder?.id.startsWith("games-windows")||folder?.id.startsWith("game-dir-");
  const isGame=isAndroid||isWindows||folder?.id.startsWith("ronw-")||folder?.id==="online-ragnarok-new-world";
  const isCode=folder?.id.startsWith("source-")||folder?.id.startsWith("android-")||folder?.id.startsWith("windows-");
  const caption=isMovie?"MOVIE ARCHIVE":isAndroid?"ANDROID APP DIRECTORY":isWindows?"WINDOWS GAME DIRECTORY":isGame?"GAME DIRECTORY":isCode?"SOURCE WORKSPACE":"FOLDER DIRECTORY";
  const detail=isMovie?"Movie artwork, video and subtitle listings can be organised here.":isAndroid?"Android package, app storage and game asset folders are listed here.":isWindows?"Windows binaries, game assets, configuration and save locations are listed here.":isGame?"This folder is ready for game resources and client assets.":isCode?"Project files and source modules will appear in this workspace.":"This folder is ready for its contents.";
  return <div className={"explorer-empty-state "+(isMovie?"is-movie":isGame?"is-game":isCode?"is-code":"")}>
    <div className="explorer-empty-emblem"><span/><Icon size={34}/><i/></div>
    <b>{caption}</b><strong>{folder?.name||"This PC"}</strong><p>{detail}</p>
    <small>HEX / DIRECTORY</small>
  </div>;
}

const MOVIE_COUNTRIES=[
  {key:"china",label:"China"},{key:"indonesia",label:"Indonesia"},{key:"south-korea",label:"South Korea"},
  {key:"taiwan",label:"Taiwan"},{key:"vietnam",label:"Vietnam"},{key:"english",label:"English"},
  {key:"italy",label:"Italy"},{key:"malaysia",label:"Malaysia"},{key:"thailand",label:"Thailand"},
  {key:"india",label:"India"},{key:"japan",label:"Japan"},{key:"philippines",label:"Philippines"},{key:"turkey",label:"Turkey"}
];
const MOVIE_GENRES=["All Genres","Action","Adventure","Animation","Biography","Comedy","Crime","Drama","Fantasy","Horror","Mystery","Romance","Sci-Fi","Thriller","War"];
function MovieCatalogue({root,onBack}:{root:ExplorerFolderEntry;onBack:()=>void}) {
  const [filter,setFilter]=useState("All Titles");
  const [genre,setGenre]=useState("All Genres");
  const [query,setQuery]=useState("");
  const entries=root.children.flatMap(collection=>{
    if(collection.kind!=="folder")return [];
    return collection.children.filter((item):item is ExplorerFolderEntry=>item.kind==="folder"&&item.id.startsWith("movie-")).map(movie=>({movie,collectionId:collection.id}));
  });
  const uniqueEntries=Array.from(new Map(entries.map(entry=>[entry.movie.id,entry])).values());
  const countrySelected=MOVIE_COUNTRIES.find(country=>country.label===filter);
  function yearOf(name:string):number {const match=name.match(/\((\d{4})\)/);return match?Number(match[1]):0;}
  function titleOf(name:string):string {return name.replace(/\s*\(\d{4}\)$/,"");}
  function badgeOf(movie:ExplorerFolderEntry):string {
    const parts=movie.description.split("·").map(part=>part.trim());
    return parts[2]||"CATALOGUE";
  }
  function genreOf(movie:ExplorerFolderEntry):string {
    const parts=movie.description.split("·").map(part=>part.trim());
    return parts[1]||"Feature";
  }
  let visible=filter==="All Titles"?uniqueEntries:countrySelected?uniqueEntries.filter(entry=>entry.collectionId==="movies-country-"+countrySelected.key):uniqueEntries;
  if(genre!=="All Genres")visible=visible.filter(entry=>genreOf(entry.movie).toLowerCase().includes(genre.toLowerCase()));
  const q=query.trim().toLowerCase();
  if(q)visible=visible.filter(entry=>(entry.movie.name+" "+entry.movie.description).toLowerCase().includes(q));
  const sectionLabel=filter==="All Titles"?"ALL MOVIES":filter.toUpperCase()+" COLLECTION";
  const heading=filter==="All Titles"?"Browse all movie titles":filter+" movies";
  return <div className="movie-catalogue">
    <header className="movie-catalogue-head">
      <div className="movie-catalogue-brand"><span><Film size={21}/></span><div><small>hexrut MEDIA LIBRARY</small><h2>Movies<span>.</span></h2><em>COUNTRY COLLECTIONS · 13 REGIONS</em></div></div>
      <label className="movie-catalogue-search"><Search size={17}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search title, year or genre..." aria-label="Search movies"/></label>
      <button className="movie-catalogue-back" type="button" onClick={onBack}><Home size={15}/> This PC</button>
    </header>
    <div className="movie-catalogue-nav-wrap">
      <span className="movie-nav-caption">BROWSE BY COUNTRY</span>
      <nav className="movie-catalogue-nav" aria-label="Movie country categories">
        <button type="button" className={filter==="All Titles"?"active":""} onClick={()=>setFilter("All Titles")}>All Titles</button>
        {MOVIE_COUNTRIES.map(country=><button type="button" key={country.key} className={filter===country.label?"active":""} onClick={()=>setFilter(country.label)}>{country.label}</button>)}
      </nav>
    </div>
    <div className="movie-genre-bar"><span>GENRE</span><div>{MOVIE_GENRES.map(item=><button type="button" key={item} className={genre===item?"active":""} onClick={()=>setGenre(item)}>{item}</button>)}</div></div>
    <div className="movie-catalogue-section">
      <div className="movie-catalogue-section-title"><div><span>{sectionLabel}</span><h3>{heading}{genre!=="All Genres"?" · "+genre:""}</h3></div><b>{visible.length} TITLES</b></div>
      {visible.length?<div className="movie-catalogue-grid">
        {visible.map((entry,index)=><article className="movie-catalogue-card" key={entry.movie.id}>
          <div className={"movie-catalogue-poster poster-tone-"+(index%8)}>
            <span className="movie-poster-mark">HEX / FILM ARCHIVE</span>
            <b>{titleOf(entry.movie.name)}</b>
            <small>{yearOf(entry.movie.name)||"—"}</small>
            <i>{badgeOf(entry.movie)}</i>
          </div>
          <div className="movie-catalogue-meta"><strong>{titleOf(entry.movie.name)}</strong><span>{yearOf(entry.movie.name)||"—"} <i>·</i> {genreOf(entry.movie)}</span></div>
        </article>)} 
      </div>:<div className="movie-catalogue-empty"><Search size={24}/><strong>No matching titles</strong><span>Change the country, genre or search text to view another collection.</span></div>}
    </div>
    <footer className="movie-catalogue-foot"><span><Film size={15}/> {uniqueEntries.length} catalogue entries · 13 country groups</span><span><ShieldCheck size={15}/> FILE PREVIEW & PLAYBACK DISABLED</span></footer>
  </div>;
}
function FileExplorer(){
  const [path,setPath]=useState<string[]>([]);
  const [query,setQuery]=useState("");
  const currentFolder=path.length?findExplorerFolder(explorerTree,path[path.length-1]):null;
  const currentItems=getExplorerContents(path);
  const filtered=currentItems.filter(item=>(item.name+" "+(item.kind==="folder"?item.description:item.detail)).toLowerCase().includes(query.trim().toLowerCase()));
  const folderCount=filtered.filter(item=>item.kind==="folder").length;
  const fileCount=filtered.length-folderCount;
  const breadcrumbs=path.map(id=>findExplorerFolder(explorerTree,id)).filter((item):item is ExplorerFolderEntry=>item!==null);
  const moviesRoot=findExplorerFolder(explorerTree,"movies");
  if(path.length===1&&path[0]==="movies"&&moviesRoot) return <div className="app-page explorer-page"><MovieCatalogue root={moviesRoot} onBack={()=>{setPath([]);setQuery("");}}/></div>;
  return <div className="app-page explorer-page">
    <PanelTitle eyebrow="PERSONAL / FILE SYSTEM" title="File Explorer." description="Browse folders and file listings. File previews and opening are disabled."/>
    <div className="explorer-location">
      <button type="button" onClick={()=>{setPath([]);setQuery("");}}><Home size={14}/> This PC</button>
      {breadcrumbs.map((folder,index)=><div className="explorer-crumb" key={folder.id}><ChevronRight size={13}/><button type="button" onClick={()=>{setPath(path.slice(0,index+1));setQuery("");}}>{folder.name}</button></div>)}
    </div>
    <div className="explorer-toolbar">
      <div className="explorer-toolbar-left">
        {path.length>0?<button className="explorer-back" type="button" onClick={()=>{setPath(path.slice(0,-1));setQuery("");}}><ArrowLeft size={14}/> Back</button>:<span className="explorer-root-label">ROOT DIRECTORY</span>}
        <span className="explorer-count">{folderCount} folders · {fileCount} files</span>
      </div>
      <label className="explorer-search"><Search size={14}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search this folder..." aria-label="Search current folder"/></label>
    </div>
    {currentFolder&&<div className="explorer-folder-heading"><FolderOpen size={16}/><div><strong>{currentFolder.name}</strong><small>{currentFolder.description}</small></div></div>}
    <div className="explorer-grid">
      {filtered.map(item=>{
        const Icon=getExplorerIcon(item);
        return item.kind==="folder"?
          <button type="button" className="explorer-entry explorer-folder" key={item.id} onClick={()=>{setPath([...path,item.id]);setQuery("");}}>
            <span className={"explorer-entry-icon folder tone-"+getExplorerIconTone(item)}><Icon size={20}/></span>
            <span className="explorer-entry-copy"><strong>{item.name}</strong><small>{item.description}</small><em>{item.children.filter(child=>child.kind==="folder").length} folders · {item.children.filter(child=>child.kind==="file").length} files</em></span>
            <ChevronRight className="explorer-entry-arrow" size={15}/>
          </button>:
          <div className="explorer-entry explorer-file" key={item.id} aria-disabled="true" title="File listing only — opening is disabled">
            <span className={"explorer-entry-icon file tone-"+getExplorerIconTone(item)}><Icon size={19}/></span>
            <span className="explorer-entry-copy"><strong>{item.name}</strong><small>{item.detail}</small><em>LIST ONLY · PREVIEW DISABLED</em></span>
            <span className="explorer-file-lock">LOCKED</span>
          </div>;
      })}
      {filtered.length===0&&(query.trim()?<div className="explorer-empty"><Search size={25}/><strong>No matching items</strong><span>Try another search in this folder.</span></div>:<ExplorerEmptyState folder={currentFolder}/>)}
    </div>
    <div className="explorer-footer"><span><Folder size={13}/> FOLDER NAVIGATION ENABLED</span><span><ShieldCheck size={13}/> FILE OPENING DISABLED</span></div>
  </div>;
}


type RadioStation={id:string;name:string;genre:string;language:string;stream:string;quality:string;accent:string};
const radioStations:RadioStation[]=[
  {id:"terengganu-fm",name:"Terengganu FM",genre:"Local · News · Music",language:"Malay",stream:"https://22243.live.streamtheworld.com/TERENGGANU_FMAAC_SC",quality:"AAC+ · 64 kbps",accent:"cyan"},
  {id:"988",name:"988 FM",genre:"Chinese Music · Talk · News",language:"Chinese",stream:"https://28103.live.streamtheworld.com/988_FMAAC.aac",quality:"AAC+ · 64 kbps",accent:"red"},
  {id:"ai-fm",name:"Ai FM",genre:"Chinese Music · Variety",language:"Chinese",stream:"https://28153.live.streamtheworld.com/AI_FMAAC.aac",quality:"AAC+ · 64 kbps",accent:"gold"},
  {id:"traxx-fm",name:"TraXX FM",genre:"English · Music · Lifestyle",language:"English",stream:"https://playerservices.streamtheworld.com/api/livestream-redirect/TRAXX_FMAAC_SC",quality:"AAC+ · 64 kbps",accent:"cyan"},
  {id:"kelantan-fm",name:"Kelantan FM",genre:"Regional · Local Music",language:"Malay",stream:"https://playerservices.streamtheworld.com/api/livestream-redirect/KELANTAN_FMAAC.aac",quality:"AAC+ · 64 kbps",accent:"cyan"},
  {id:"sabah-fm",name:"Sabah FM",genre:"Regional · News · Music",language:"Malay",stream:"https://playerservices.streamtheworld.com/api/livestream-redirect/SABAH_FMAAC.aac",quality:"AAC+ · 64 kbps",accent:"cyan"},
  {id:"pahang-fm",name:"Pahang FM",genre:"Regional · News · Music",language:"Malay",stream:"https://28163.live.streamtheworld.com/PAHANG_FMAAC.aac",quality:"AAC+ · 64 kbps",accent:"cyan"},
  {id:"red-fm",name:"REDfm",genre:"Sarawak · Adult Contemporary",language:"English",stream:"https://22273.live.streamtheworld.com/RED_FMAAC.aac",quality:"AAC+ · 64 kbps",accent:"red"},
  {id:"gegar-muzik",name:"Gegar Muzik FM",genre:"Malay Hits · Music",language:"Malay",stream:"https://usa3.fastcast4u.com/proxy/gegarmuzikfm?mp=/1",quality:"AAC+ · 128 kbps",accent:"red"},
  {id:"radio-rosak",name:"Radio Rosak",genre:"Alternative Rock · Jazz · Pop",language:"Mixed",stream:"https://radiorosak.radioca.st/stream",quality:"AAC+ · 48 kbps",accent:"violet"},
  {id:"myfriends",name:"MyFriends Station",genre:"Classic Rock · Local Music",language:"Mixed",stream:"https://cast3.asurahosting.com/proxy/myfriend/stream",quality:"MP3 · 128 kbps",accent:"gold"},
  {id:"jei-fm",name:"Jei FM Klang",genre:"Tamil · Kollywood",language:"Tamil",stream:"https://usa3.fastcast4u.com/proxy/jeifm?mp=/1",quality:"MP3 · 320 kbps",accent:"red"},
  {id:"slow-rock-90",name:"Slow Rock 90s",genre:"90s · Classic Rock",language:"Mixed",stream:"https://stream.zeno.fm/hiut6cwfoneuv",quality:"MP3 · 128 kbps",accent:"violet"},
  {id:"minnal-fm",name:"Minnal FM",genre:"Tamil · News · Music",language:"Tamil",stream:"https://28153.live.streamtheworld.com/MINNAL_FMAAC.aac",quality:"AAC+ · 64 kbps",accent:"gold"}
];

function OnlineRadioPlayer(){
  const audioRef=useRef<HTMLAudioElement|null>(null);
  const [stationId,setStationId]=useState("terengganu-fm");
  const [playing,setPlaying]=useState(false);
  const [volume,setVolume]=useState(0.8);
  const [status,setStatus]=useState("READY");
  const [error,setError]=useState("");
  const [filter,setFilter]=useState("ALL");
  const activeStation=radioStations.find(station=>station.id===stationId)||radioStations[0];
  const visibleStations=radioStations.filter(station=>filter==="ALL"||station.language.toUpperCase()===filter);

  useEffect(()=>{
    const audio=audioRef.current;
    if(!audio)return;
    audio.pause();
    audio.src=activeStation.stream;
    audio.load();
    setPlaying(false);
    setStatus("READY");
    setError("");
  },[stationId,activeStation.stream]);

  useEffect(()=>{
    if(audioRef.current)audioRef.current.volume=volume;
  },[volume]);

  const togglePlayback=async()=>{
    const audio=audioRef.current;
    if(!audio)return;
    if(playing){
      audio.pause();
      setPlaying(false);
      setStatus("PAUSED");
      return;
    }
    setError("");
    setStatus("CONNECTING");
    try{
      await audio.play();
    }catch{
      setPlaying(false);
      setStatus("UNAVAILABLE");
      setError("This direct stream could not be started. Check your connection or choose another station.");
    }
  };

  const selectStation=(id:string)=>{
    if(id===stationId)return;
    audioRef.current?.pause();
    setPlaying(false);
    setStationId(id);
  };

  return <div className="app-page radio-page">
    <PanelTitle eyebrow="MALAYSIA / DIRECT RADIO" title="hexrut Radio." description="Direct-play Malaysian radio streams only. Select a station and press Play."/>
    <audio
      ref={audioRef}
      preload="none"
      onPlaying={()=>{setPlaying(true);setStatus("ON AIR");setError("");}}
      onPause={()=>setPlaying(false)}
      onWaiting={()=>setStatus("BUFFERING")}
      onStalled={()=>setStatus("BUFFERING")}
      onError={()=>{setPlaying(false);setStatus("UNAVAILABLE");setError("The station stream is offline or could not be reached. Please select another direct stream.");}}
    />
    <section className="radio-now-card">
      <div className="radio-now-top">
        <span><Signal size={14}/> DIRECT STREAM · {radioStations.length} STATIONS</span>
        <b className={playing?"radio-status-live":"radio-status-ready"}><i/>{status}</b>
      </div>
      <div className="radio-now-main">
        <div className={"radio-art radio-art-"+activeStation.accent}><span className="radio-art-orbit"/><Radio size={38}/><small>HEX / FM</small></div>
        <div className="radio-now-copy">
          <small>NOW SELECTED</small>
          <h3>{activeStation.name}</h3>
          <p>{activeStation.genre}</p>
          <div className="radio-tags"><span>{activeStation.language}</span><span>{activeStation.quality}</span><span>DIRECT AUDIO</span></div>
        </div>
      </div>
      <div className="radio-controls">
        <button className="radio-play-button" type="button" onClick={togglePlayback} aria-label={playing?"Pause radio":"Play radio"}>
          {playing?<Pause size={20} fill="currentColor"/>:<Play size={20} fill="currentColor"/>}
          {playing?"Pause":"Play Live Radio"}
        </button>
        <label className="radio-volume">
          {volume===0?<VolumeX size={17}/>:<Volume2 size={17}/>}
          <input aria-label="Radio volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={event=>setVolume(Number(event.target.value))}/>
          <span>{Math.round(volume*100)}%</span>
        </label>
      </div>
      {error&&<p className="radio-error" role="status">{error}</p>}
      <div className="radio-equalizer" aria-hidden="true">{Array.from({length:thirtyBars},(_,index)=><i key={index} style={{animationDelay:(index*55)+"ms"}}/>)}</div>
    </section>
    <div className="radio-list-header">
      <div><span>DIRECT STREAM DIRECTORY</span><h3>Choose a station</h3><small>{visibleStations.length} playable stream entries</small></div>
      <label className="radio-filter"><select value={filter} onChange={event=>setFilter(event.target.value)}>
        <option value="ALL">All languages</option>
        <option value="MALAY">Malay</option>
        <option value="ENGLISH">English</option>
        <option value="CHINESE">Chinese</option>
        <option value="TAMIL">Tamil</option>
        <option value="MIXED">Mixed</option>
      </select></label>
    </div>
    <div className="radio-station-grid">
      {visibleStations.map(station=><button type="button" key={station.id} className={"radio-station-card "+(station.id===stationId?"selected":"")} onClick={()=>selectStation(station.id)}>
        <span className={"radio-station-mark "+station.accent}><Radio size={17}/></span>
        <span className="radio-station-copy"><strong>{station.name}</strong><small>{station.genre}</small><em>{station.language} · {station.quality}</em></span>
        <span className="radio-station-select">{station.id===stationId?"SELECTED":"PLAY"}</span>
      </button>)}
    </div>
    <p className="radio-disclaimer">Only direct audio stream URLs are listed here. Broadcaster website links and web-player-only stations are excluded. Third-party stream availability can still change.</p>
  </div>;
}
const thirtyBars=24;

function PanelTitle({eyebrow,title,description}:{eyebrow:string;title:string;description:string}) {
  return <div className="app-panel-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>;
}

function ServerMonitor() {
  const metrics = useTelemetry();
  const series = metrics.history;
  const uptimeDays=Math.floor(metrics.uptimeSeconds/86400);
  const uptimeMonths=Math.floor(uptimeDays/30);
  const uptimeRemainderDays=uptimeDays%30;
  const uptimeHours=Math.floor((metrics.uptimeSeconds%86400)/3600);
  const uptimeMinutes=Math.floor((metrics.uptimeSeconds%3600)/60);
  const uptimeSeconds=metrics.uptimeSeconds%60;
  const uptimeFormatted=[
    uptimeMonths>0?uptimeMonths+" "+(uptimeMonths===1?"month":"months"):null,
    uptimeRemainderDays>0?uptimeRemainderDays+" "+(uptimeRemainderDays===1?"day":"days"):null,
    String(uptimeHours).padStart(2,"0")+":"+String(uptimeMinutes).padStart(2,"0")+":"+String(uptimeSeconds).padStart(2,"0")
  ].filter(Boolean).join(" ");
  const hardware=hardwareProfile;
  const cards=[
    {label:"CPU LOAD",value:metrics.cpu,unit:"%",icon:Cpu,color:"blue"},
    {label:"RAM LOAD",value:metrics.ram,unit:"%",icon:MemoryStick,color:"violet"},
    {label:"GPU LOAD",value:metrics.gpu,unit:"%",icon:Radio,color:"cyan"},
    {label:"SSD USAGE",value:metrics.ssd,unit:"%",icon:HardDrive,color:"amber"}
  ];
  return <div className="monitor-page">
    <div className="monitor-banner"><div><h3>System telemetry</h3><p>Hardware performance overview and environment readings</p></div><div className="monitor-banner-icon"><Activity size={28}/></div></div>
    <section className="monitor-hardware-card">
      <div className="monitor-hardware-heading"><div><span>HARDWARE PROFILE</span><h3 className="pc-device-name">𝗜𝗡𝗜 𝗔𝗗𝗔𝗟𝗔𝗛 𝗣𝗖 𝗖𝗔𝗣 𝗔𝗬𝗔𝗠</h3></div><b>9 COMPONENTS</b></div>
      <div className="monitor-hardware-grid">{hardware.map(part=>{const Icon=part.icon;return <div className="monitor-hardware-item" key={part.label}><span><Icon size={16}/></span><div><small>{part.label}</small><strong>{part.value}</strong><em>{part.detail}</em></div></div>;})}</div>
    </section>
    <div className="metric-grid">{cards.map(c=>{const Icon=c.icon;return <div className="metric-card" key={c.label}><div className="metric-top"><span>{c.label}</span><Icon size={16}/></div><div className="metric-value">{c.value}<small>{c.unit}</small></div><div className="metric-track"><span style={{width:c.value+"%"}}/></div></div>;})}</div>
    <div className="monitor-lower">
      <div className="monitor-chart-card"><div className="card-heading"><div><strong>CPU activity</strong><small>Activity trend</small></div><span className="live-pill">TREND</span></div><div className="bar-chart">{series.map((v,i)=><span key={i} style={{height:v+"%"}}/>)}</div><div className="chart-axis"><span>OLDER</span><span>NOW</span></div></div>
      <div className="monitor-side-card"><strong>Environment readings</strong><div className="reading-row"><span><Thermometer size={15}/> CPU package</span><b>{metrics.cpuTemp}°C</b></div><div className="reading-row"><span><Thermometer size={15}/> GPU core / hotspot</span><b>{metrics.gpuTemp}° / {metrics.gpuHotspot}°C</b></div><div className="reading-row"><span><MemoryStick size={15}/> GPU VRAM</span><b>{metrics.vram.toFixed(1)} / 16 GB</b></div><div className="reading-row"><span><Fan size={15}/> Case / radiator fans</span><b>{metrics.fanRPM.toLocaleString()} RPM</b></div><div className="reading-row"><span><Droplets size={15}/> AIO pump</span><b>{metrics.pumpRPM.toLocaleString()} RPM</b></div><div className="reading-row"><span><ArrowDownUp size={15}/> Network down/up</span><b>{metrics.download}/{metrics.upload} Mbps</b></div><div className="reading-row"><span><Activity size={15}/> Requests</span><b>{metrics.requests.toLocaleString()}</b></div><div className="reading-row"><span><Radio size={15}/> Response time</span><b>{metrics.latency} ms</b></div><div className="reading-row"><span><Activity size={15}/> Uptime</span><b>{uptimeFormatted}</b></div></div>
    </div></div>;
}

function Guestbook() {
  const [name,setName]=useState("");
  const [message,setMessage]=useState("");
  const [entries,setEntries]=useState<{id:number;name:string;message:string;created_at:string}[]>([]);
  const [sent,setSent]=useState(false);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  useEffect(()=>{
    let cancelled=false;
    fetch("/api/guestbook",{cache:"no-store"}).then(async response=>{
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Guestbook storage is not ready.");
      if(!cancelled)setEntries(data.entries||[]);
    }).catch(e=>{if(!cancelled)setError(e instanceof Error?e.message:"Guestbook is not available.");});
    return ()=>{cancelled=true;};
  },[]);
  const submit=async(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();setError("");setSent(false);setLoading(true);
    try{
      const response=await fetch("/api/guestbook",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name,message})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Unable to submit message.");
      setName("");setMessage("");setSent(true);
    }catch(e){setError(e instanceof Error?e.message:"Unable to submit message.");}
    finally{setLoading(false);}
  };
  return <div className="app-page"><PanelTitle eyebrow="COMMUNITY / GUESTBOOK" title="Leave a mark." description="A small note from you makes this digital space more personal."/>
    <div className="guestbook-layout"><form className="guest-form" onSubmit={submit}><div className="form-heading"><MessageSquare size={18}/><strong>Write a message</strong></div><label>Your name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="How should we call you?" maxLength={60} minLength={2} required/><label>Message</label><textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Leave a friendly message..." rows={4} maxLength={500} minLength={3} required/><div className="form-bottom"><small>{message.length}/500 characters</small><button className="app-primary" type="submit" disabled={loading}><Plus size={15}/>{loading?"Submitting...":"Submit message"}</button></div>{sent&&<p className="inline-success"><Check size={14}/> Submitted. Your message is awaiting Admin approval.</p>}{error&&<p className="inline-error"><X size={14}/>{error}</p>}</form>
    <div className="guest-entries"><div className="card-heading"><div><strong>Approved messages</strong><small>{entries.length} public messages</small></div><span className="pending-pill">MODERATED</span></div>{entries.length?entries.map(e=><div className="guest-entry" key={e.id}><div className="guest-avatar">{e.name.slice(0,1).toUpperCase()}</div><div><strong>{e.name}</strong><small>{new Date(e.created_at).toLocaleDateString()}</small><p>{e.message}</p></div></div>):<div className="empty-state"><MessageSquare size={26}/><strong>No public messages yet</strong><span>Approved Guestbook entries will appear here.</span></div>}
    </div></div>
    <p className="content-note">All submissions are stored as pending and remain private until an administrator approves them. <a href="/privacy">Read the privacy notice.</a></p>
  </div>;
}
function VisitorLogs(){
  return <div className="app-page"><PanelTitle eyebrow="ADMIN / VISITORS" title="Visitor activity" description="A private view of incoming website sessions and page activity."/>
    <div className="visitor-summary"><div><small>SESSIONS TODAY</small><strong>—</strong><span>Waiting for database</span></div><div><small>UNIQUE VISITORS</small><strong>—</strong><span>Waiting for database</span></div><div><small>COUNTRIES</small><strong>—</strong><span>Waiting for database</span></div></div>
    <div className="visitor-table"><div className="visitor-table-head"><strong>Recent visitor records</strong><span className="setup-pill">DATABASE NOT CONFIGURED</span></div><div className="empty-state"><ShieldCheck size={27}/><strong>No real visitor data is being recorded yet</strong><span>IP logging remains disabled. Configure persistent storage and review the privacy notice before enabling it.</span></div></div>
    <p className="content-note">Privacy controls planned: clear purpose notice, limited retention, admin-only access and deletion controls. No browser fingerprinting.</p>
  </div>;
}

export default function AppContent({appId,appName}:{appId:AppId;appName:string}) {
  const [note,setNote]=useState("Capture ideas, workshop notes and things to build next...");
  const [siteSettings,setSiteSettings]=useState<SiteSettings|null>(null);
  useEffect(()=>{
    let cancelled=false;
    fetch("/api/site-content",{cache:"no-store"}).then(async response=>{
      if(!response.ok)return null;
      return response.json();
    }).then(data=>{if(!cancelled&&data?.settings)setSiteSettings(data.settings as SiteSettings);}).catch(()=>undefined);
    return ()=>{cancelled=true;};
  },[]);
  if(appId==="monitor") return <ServerMonitor/>;
  if(appId==="guestbook") return <Guestbook/>;
  if(appId==="visitors") return <VisitorLogs/>;
  if(appId==="admin") return <div className="app-page admin-launch"><span className="admin-lock"><ShieldCheck size={30}/></span><PanelTitle eyebrow="SECURITY / ADMINISTRATION" title="Control centre access" description="Sign in to manage your hexrut OS workspace, guestbook moderation and private visitor records."/><a className="app-primary" href="/admin/login">Open secure admin login <ExternalLink size={15}/></a><small>Admin authentication is configured separately from the public desktop.</small></div>;
  if(appId==="profile") {
    const alias=siteSettings?.profile?.alias?.trim()||"hexrut";
    const fakeName=siteSettings?.profile?.fakeName?.trim()||"Mahu mencari sesuatu ke? Dah jumpa?";
    const bio=siteSettings?.profile?.bio?.trim()||"I enjoy exploring technology and building practical digital tools — from mobile apps and desktop utilities to motorcycle and gaming-related systems. I like clean interfaces, useful features and solutions that make everyday tasks easier.";
    const focus=[
      {title:"App Development",detail:"Android · Kotlin · Jetpack Compose",icon:Smartphone,tone:"cyan"},
      {title:"Desktop & Web",detail:"Next.js · TypeScript · UI tools",icon:Code2,tone:"gold"},
      {title:"System Utilities",detail:"Diagnostics · Data · Automation",icon:Wrench,tone:"red"},
      {title:"Gaming Tools",detail:"Game overlays · Detection utilities",icon:Gamepad2,tone:"violet"}
    ];
    const interests=["App Development","PC Hardware","Motorcycle Technology","Gaming Utilities","System Tools","Interface Design"];
    return <div className="app-page profile-page">
      <PanelTitle eyebrow="IDENTITY / PROFILE" title="My Profile." description="A little about the person behind hexrut OS."/>
      <section className="profile-identity-card">
        <div className="profile-avatar-wrap">
          <div className="profile-avatar"><Cpu size={39}/><span>HX</span></div>
          <i className="profile-avatar-status"/>
        </div>
        <div className="profile-identity-main">
          <div className="profile-name-label"><span>PROFILE IDENTITY</span><b>PERSONAL SPACE</b></div>
          <div className="profile-alias-row"><h3>{alias}</h3><span>ALIAS / NICKNAME</span></div>
          <div className="profile-fake-name">
            <small>Name</small>
            <span className="profile-obfuscated-name" aria-label="Private name obscured">{fakeName}</span>
          </div>
          <span className="profile-privacy"><ShieldCheck size={13}/> Name kept blurred for privacy</span>
        </div>
        <aside className="profile-identity-meta">
          <div><span>WORKSPACE</span><strong>hexrut OS</strong></div>
          <div><span>IDENTITY</span><strong>Alias only</strong></div>
          <div><span>STATUS</span><strong className="profile-active"><i/> ACTIVE</strong></div>
        </aside>
      </section>

      <div className="profile-content-grid">
        <section className="profile-panel profile-about">
          <div className="profile-panel-heading"><span className="profile-panel-icon red"><UserRound size={18}/></span><div><small>INTRODUCTION</small><h3>About Me</h3></div></div>
          <p>{bio}</p>
          <div className="profile-about-tags"><span>Tech Enthusiast</span><span>Creative Builder</span><span>Problem Solver</span></div>
        </section>

        <section className="profile-panel profile-focus">
          <div className="profile-panel-heading"><span className="profile-panel-icon gold"><Target size={18}/></span><div><small>WHAT I EXPLORE</small><h3>Core Focus</h3></div></div>
          <div className="profile-focus-grid">
            {focus.map(item=>{const Icon=item.icon;return <div className={"profile-focus-item "+item.tone} key={item.title}><Icon size={21}/><div><strong>{item.title}</strong><small>{item.detail}</small></div></div>;})}
          </div>
        </section>

        <section className="profile-panel profile-interests">
          <div className="profile-panel-heading"><span className="profile-panel-icon cyan"><Heart size={18}/></span><div><small>PERSONAL INTERESTS</small><h3>Things I Like</h3></div></div>
          <div className="profile-interest-list">{interests.map((item,i)=><span key={item}><i>{String(i+1).padStart(2,"0")}</i>{item}</span>)}</div>
        </section>
      </div>
      <div className="profile-footnote"><ShieldCheck size={13}/> Public alias: <strong>{alias}</strong><span>Private name is intentionally blurred.</span></div>
    </div>;
  }
  if(appId==="experience") {
    const journey=[
      {year:"2011 – 2012",title:"Digital Beginnings & Gaming",category:"EXPLORATION",icon:Gamepad2,tone:"red",description:"The journey starts with curiosity about computers, games and the digital world. Exploring games and everyday technology created an interest in what happens behind the screen: settings, hardware, software and the small details that shape the experience. This first chapter is about discovering, asking questions and learning by trying.",tags:["Gaming","Computers","Curiosity"]},
      {year:"2013 – 2014",title:"Learning by Doing",category:"DISCOVERY",icon:Cpu,tone:"cyan",description:"Curiosity grew into hands-on exploration. Troubleshooting, changing configurations and understanding why something worked—or failed—became valuable ways to learn. Each challenge encouraged a more patient approach: observe the problem, test one change at a time and understand the result.",tags:["Troubleshooting","System Settings","Problem Solving"]},
      {year:"2015 – 2016",title:"First Steps into Coding",category:"CODING",icon:Code2,tone:"gold",description:"The next step was looking beyond using software and exploring how it is made. Programming logic, simple scripts and small experiments introduced a new way to approach problems: break an idea into smaller parts, test it and improve it. Mistakes became part of the learning process.",tags:["Programming Logic","Scripting","Experimentation"]},
      {year:"2017 – 2018",title:"Game Systems & Custom Tools",category:"GAMING / TOOLS",icon:Wrench,tone:"cyan",description:"Gaming interest developed into technical curiosity about configuration files, game systems, utilities and in-game information. The focus shifted towards understanding how tools work and how useful information can be presented clearly. Research and practical experimentation became an important part of this chapter.",tags:["Game Utilities","Configuration","Technical Research"]},
      {year:"2019 – 2020",title:"Building Useful Utilities",category:"PRACTICAL TOOLS",icon:Gauge,tone:"gold",description:"Everyday needs began to look like opportunities for useful tools. Calculations, repeated tasks and scattered information could be made simpler through better organisation and purpose-built utilities. This chapter reflects a practical mindset: build something that solves a real problem and is straightforward to use.",tags:["Workflow","Useful Tools","Organisation"]},
      {year:"2021 – 2023",title:"Android Apps & Practical Projects",category:"APP DEVELOPMENT",icon:Smartphone,tone:"gold",description:"Application development became a new direction for turning ideas into working features. Exploring Android Studio, Kotlin and Jetpack Compose connected interface design with input fields, calculations and data handling. Project ideas such as motorcycle tools, workshop billing and diagnostic utilities reflect an interest in software built around real tasks.",tags:["Android Studio","Kotlin","Jetpack Compose","App Design"]},
      {year:"2024 – PRESENT",title:"Web Systems & hexrut OS",category:"WEB / SYSTEMS",icon:ShieldCheck,tone:"red",description:"The journey continues across web development, desktop-style experiences, game utilities and cybersecurity learning. Working with tools such as Next.js and TypeScript has helped shape hexrut OS into a personal digital environment. The focus remains on learning, building useful features and approaching security work responsibly and only within authorised environments.",tags:["Next.js","TypeScript","hexrut OS","Cybersecurity","Continuous Learning"]}
    ];
    const tracks=[
      {title:"Coding",detail:"Apps · Web · Desktop tools",icon:Code2,tone:"gold"},
      {title:"Gaming",detail:"Game systems · Utilities · Optimisation",icon:Gamepad2,tone:"cyan"},
      {title:"Ethical Hacking",detail:"Security learning · Legal test labs",icon:ShieldCheck,tone:"red"}
    ];
    return <div className="app-page experience-page">
      <PanelTitle eyebrow="JOURNEY / EXPERIENCE" title="My Journey." description="A personal timeline of curiosity, hands-on learning and ideas becoming useful digital projects — from 2011 to the present."/>
      <section className="experience-intro">
        <div className="experience-start"><small>STARTED IN</small><strong>2011</strong><span>Still learning. Still building.</span></div>
        <div className="experience-intro-copy"><span>PERSONAL LEARNING JOURNEY</span><h3>From curious beginnings to ideas made real.</h3><p>What began with exploring games and computers gradually became an interest in understanding systems, creating tools and improving everyday workflows. Over time, that curiosity expanded into app development, web experiences and responsible security learning. Every chapter brings another opportunity to learn and build.</p></div>
      </section>
      <div className="experience-track-grid">
        {tracks.map(track=>{const Icon=track.icon;return <div className={"experience-track "+track.tone} key={track.title}><span><Icon size={20}/></span><div><strong>{track.title}</strong><small>{track.detail}</small></div></div>;})}
      </div>
      <section className="experience-timeline">
        <div className="experience-timeline-heading"><div><span>2011 — NOW</span><h3>Milestones</h3></div><b>7 CHAPTERS</b></div>
        <div className="experience-timeline-list">
          {journey.map((item,index)=>{const Icon=item.icon;return <article className={"experience-entry "+item.tone} key={item.year}>
            <div className="experience-marker"><Icon size={17}/></div>
            <div className="experience-entry-body">
              <div className="experience-entry-meta"><span>{item.year}</span><b>{item.category}</b></div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <div className="experience-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
            </div>
            <small className="experience-step">{String(index+1).padStart(2,"0")}</small>
          </article>;})}
        </div>
      </section>
      <p className="experience-note"><ShieldCheck size={14}/> The journey continues: stay curious, keep building, learn from every challenge and use technology responsibly.</p>
    </div>;
  }
  if(appId==="contact") return <div className="app-page"><PanelTitle eyebrow="CONTACT / CONNECT" title="Let's connect." description="Choose a channel to start a conversation."/><div className="contact-option"><span><Mail size={19}/></span><div><strong>Email</strong><small>Add your public contact email in Admin settings.</small></div><ExternalLink size={16}/></div><div className="contact-option"><span><Github size={19}/></span><div><strong>GitHub</strong><small aria-label="GitHub address left blank">&nbsp;</small></div></div></div>;
  if(appId==="notes") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / NOTES" title="A space for thoughts." description="A quick scratchpad for ideas and reminders."/><textarea className="notes-editor" value={note} onChange={e=>setNote(e.target.value)} /><p className="content-note">Notes are currently held in this open window only.</p></div>;
  if(appId==="music") return <OnlineRadioPlayer/>;
  if(appId==="calendar") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / CALENDAR" title="Your calendar." description="Keep track of dates and milestones."/><div className="calendar-preview"><CalendarDays size={30}/><strong>{new Date().toLocaleDateString(undefined,{month:"long",year:"numeric"})}</strong><div className="calendar-days">{["M","T","W","T","F","S","S"].map((d,i)=><b key={i}>{d}</b>)}{Array.from({length:35},(_,i)=><span className={i+1===new Date().getDate()?"today":""} key={i}>{(i+1)<=31?(i+1):""}</span>)}</div></div></div>;
  if(appId==="files") return <FileExplorer/>;
  if(appId==="gallery") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / GALLERY" title="Gallery." description="Images and media published from your Admin workspace."/><div className="gallery-grid">{siteSettings?.media?.filter(item=>item.url).map((item,i)=><a className="gallery-tile" href={item.url} target="_blank" rel="noreferrer" key={item.url+"-"+i}><img src={item.url} alt={item.title||"Gallery image"}/><strong>{item.title||"Media item"}</strong></a>)}</div>{!siteSettings?.media?.length&&<div className="empty-state"><HardDrive size={30}/><strong>No media has been added</strong><span>Add media URLs to the media list in Admin → Profile / Theme.</span></div>}</div>;
  return <div className="app-page"><PanelTitle eyebrow="SYSTEM" title={appName} description="Workspace settings and preferences."/><div className="settings-row"><span><Wifi size={17}/> Desktop environment</span><b className="status-good">ONLINE</b></div><div className="settings-row"><span><ShieldCheck size={17}/> Security status</span><b>ADMIN SETUP REQUIRED</b></div></div>;
}
