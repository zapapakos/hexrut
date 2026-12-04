"use client";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUp, Check, ChevronRight, Download, File, FileArchive, FileCode2, FileImage, FileJson, FileText, Film, Folder, Gamepad2, Grid3X3, HardDrive, Home, Info, List, Monitor, MoreHorizontal, Search, Settings2, ShieldCheck, SlidersHorizontal, X } from "lucide-react";

type Entry = { name:string; kind:"folder"|"file"; type:string; size:string; modified:string; detail:string };
type Movie = { title:string; year:string; genre:string; quality:string; duration:string; synopsis:string; path:string; art:string; initials:string };
const F=(name:string,size:string,detail:string):Entry=>({name,kind:"folder",type:"File folder",size,modified:"Dec 04, 2026",detail});
const D=(name:string,type:string,size:string,detail:string):Entry=>({name,kind:"file",type,size,modified:"Dec 04, 2026",detail});

const root:Entry[]=[
 F("Games","42.8 GB","Installed games, launchers and configuration files."),
 F("Movies","186.4 GB","Personal movie catalogue organized by genre and year."),
 F("Hacking & Cybersecurity","1.86 GB","Defensive security lab with practical audit tools and reusable templates."),
 F("Documents","128 MB","Personal documents and notes."),F("Downloads","3.2 GB","Downloaded files and installers."),
 F("Screenshots","2.1 GB","Desktop and game screenshots."),F("Music","4.6 GB","Music collection."),
 F("Projects","890 MB","Source code and project files.")
];
const games:Entry[]=[
 F("Ragnarok Online","8.42 GB","Game client, configuration and resource files."),
 F("Ragnarok Online Classic","6.18 GB","Classic game client and its settings."),
 F("Game Launchers","1.26 GB","Launchers and update utilities."),
 F("Emulators & Tools","4.10 GB","Emulation tools and game support utilities."),
 F("Game Backups","22.8 GB","Archived game installers and backups.")
];
const ro:Entry[]=[
 F("Binaries","1.84 GB","Launcher, main executable and support libraries."),
 F("Config","24.6 MB","Client configuration and server list."),
 F("Controller","3.8 MB","Gamepad maps, keyboard layouts and hotkeys."),
 F("Settings","6.2 MB","Graphics, audio, display and performance settings."),
 F("Data","6.42 GB","Game resource archives and patch metadata."),
 F("Screenshots","118 MB","In-game screenshots."),F("Logs","2.4 MB","Launcher and client log files."),
 D("README.txt","Text document","4 KB","Notes about this game installation.")
];
const cyber:Entry[]=[
 F("01 - Security Lab","84 MB","Lab documentation, isolated practice environment and readiness checks."),
 F("02 - Network & Asset Audit","126 MB","Authorized scope, asset inventory and network review worksheets."),
 F("03 - Linux & Windows","38 MB","Local operating-system baseline and hardening references."),
 F("04 - Web Security","64 MB","TLS, HTTP security headers and website configuration review."),
 F("05 - Incident Response","22 MB","Triage checklist, incident timeline and recovery playbooks."),
 F("06 - File & Malware Triage","18 MB","Read-only file hashes, metadata and safe triage records."),
 F("07 - Identity & Access","9 MB","MFA rollout, account reviews and password-policy templates."),
 F("08 - Reports & Evidence","48 MB","Findings register, evidence log and report templates."),
 F("09 - Tools & Utilities","32 MB","Local-only Python and shell helpers for defensive checks."),
 F("10 - Learning & Notes","16 MB","Study notes, glossary and learning roadmap."),
 F("11 - Backup & Baselines","1.2 GB","Configuration snapshots and backup records."),
 F("12 - Templates","14 MB","Reusable CSV, Markdown and JSON templates."),
 D("README-START-HERE.md","Markdown document","6 KB","Guide to the security workspace and safe-use rules."),
 D("authorized-scope.txt","Text document","2 KB","Record systems you own or are authorized to assess."),
 D("lab-settings.json","JSON configuration","3 KB","Example lab settings without credentials or secrets."),
 D("security-tools-index.csv","CSV spreadsheet","8 KB","Defensive utilities and usage notes.")
];
const cyberDirs:Record<string,Entry[]>={
 "01 - Security Lab":[D("lab-overview.md","Markdown document","5 KB","Lab purpose, layout and operating rules."),D("authorized-devices.csv","CSV spreadsheet","4 KB","Inventory of personally owned or authorized devices."),D("environment.json","JSON configuration","2 KB","Example isolated lab environment."),D("lab-readiness-checklist.md","Markdown document","4 KB","Isolation, snapshots, backups and recovery."),D("change-log.md","Markdown document","3 KB","Record lab changes."),D("virtual-machines.csv","CSV spreadsheet","3 KB","Track VMs and snapshot dates.")],
 "02 - Network & Asset Audit":[D("network-scope-template.txt","Text document","3 KB","Approved ranges, assets, dates and exclusions."),D("asset-inventory.csv","CSV spreadsheet","8 KB","Device, owner, OS, IP and review date columns."),D("router-hardening-checklist.md","Markdown document","6 KB","Router, firmware, Wi-Fi and remote-access checklist."),D("network-baseline.json","JSON configuration","4 KB","Example network documentation."),D("open-services-review.csv","CSV spreadsheet","3 KB","Services confirmed by the system owner."),D("wifi-security-review.md","Markdown document","4 KB","Wi-Fi encryption and router review.")],
 "03 - Linux & Windows":[D("linux-baseline-audit.sh","Shell script","5 KB","Read-only local firewall and SSH configuration checks."),D("windows-baseline-audit.ps1","PowerShell script","7 KB","Read-only Windows firewall and Defender status report."),D("linux-hardening-guide.md","Markdown document","9 KB","Linux account, update, firewall and SSH notes."),D("windows-hardening-guide.md","Markdown document","8 KB","Windows update, firewall and account-security notes."),D("system-inventory.py","Python script","4 KB","Collect basic information about the local computer."),D("baseline-review.csv","CSV spreadsheet","3 KB","Track system baseline checks.")],
 "04 - Web Security":[D("web-security-review.md","Markdown document","7 KB","Manual checklist for an owned or authorized website."),D("security-headers-check.py","Python script","5 KB","Read common HTTP response security headers."),D("tls-certificate-check.py","Python script","5 KB","Read TLS certificate issuer and expiry metadata."),D("cookie-review-template.csv","CSV spreadsheet","3 KB","Document Secure, HttpOnly and SameSite flags."),D("web-findings-template.md","Markdown document","4 KB","Record observations and remediation."),D("https-review-notes.md","Markdown document","3 KB","HTTPS and redirect review notes.")],
 "05 - Incident Response":[D("incident-response-playbook.md","Markdown document","10 KB","Prepare, identify, contain, recover and learn."),D("first-response-checklist.md","Markdown document","6 KB","Evidence preservation and escalation checklist."),D("incident-timeline.csv","CSV spreadsheet","3 KB","Time, event, source and action columns."),D("communication-plan.md","Markdown document","4 KB","Internal notifications and updates."),D("recovery-validation.md","Markdown document","4 KB","Post-recovery validation."),D("lessons-learned.md","Markdown document","3 KB","Incident review and improvements.")],
 "06 - File & Malware Triage":[D("sha256-inventory.py","Python script","4 KB","Calculate file hashes without executing files."),D("file-triage-checklist.md","Markdown document","6 KB","Safe read-only suspicious-file review."),D("quarantine-register.csv","CSV spreadsheet","3 KB","Track hashes, source and handling notes."),D("sample-metadata.json","JSON file","2 KB","Fictional sample metadata."),D("analysis-notes-template.md","Markdown document","3 KB","Record observations without running unknown files."),D("hash-comparison.csv","CSV spreadsheet","2 KB","Compare hashes with trusted vendor records.")],
 "07 - Identity & Access":[D("access-review.csv","CSV spreadsheet","4 KB","Account owner, role, approval and review date."),D("mfa-rollout-checklist.md","Markdown document","5 KB","Plan multi-factor authentication."),D("password-policy-template.md","Markdown document","4 KB","Password, MFA and recovery policy."),D("privileged-account-register.csv","CSV spreadsheet","3 KB","Approved administrator accounts and owners."),D("joiner-mover-leaver.md","Markdown document","4 KB","Account lifecycle and access removal."),D("service-account-review.csv","CSV spreadsheet","3 KB","Purpose and ownership of service accounts.")],
 "08 - Reports & Evidence":[D("security-assessment-report.md","Markdown document","8 KB","Executive summary, scope, findings and remediation."),D("findings-register.csv","CSV spreadsheet","5 KB","Finding ID, severity, evidence, owner and status."),D("evidence-log-template.md","Markdown document","5 KB","Evidence ID, hash, time and custody notes."),D("monthly-security-review.md","Markdown document","4 KB","Monthly review and action tracker."),D("risk-register.csv","CSV spreadsheet","4 KB","Risk, likelihood, impact and treatment."),D("remediation-tracker.csv","CSV spreadsheet","3 KB","Track fixes, due dates and retest results.")],
 "09 - Tools & Utilities":[D("sha256-inventory.py","Python script","4 KB","Generate SHA-256 file inventory locally."),D("parse-auth-log.py","Python script","5 KB","Summarize failed login entries in a local log."),D("system-inventory.py","Python script","4 KB","Display hostname and operating system."),D("security-headers-check.py","Python script","5 KB","Read common HTTP security headers."),D("tls-certificate-check.py","Python script","5 KB","Read certificate issuer and expiry."),D("requirements.txt","Text document","1 KB","Python standard library only."),D("USAGE.md","Markdown document","5 KB","Safe usage notes and examples."),F("output","0 KB","Store generated reports here.")],
 "10 - Learning & Notes":[D("cybersecurity-roadmap.md","Markdown document","8 KB","Defensive-security learning plan."),D("networking-glossary.md","Markdown document","7 KB","Networking and security terms."),D("linux-command-notes.md","Markdown document","6 KB","System administration notes."),D("web-security-notes.md","Markdown document","7 KB","HTTP, TLS and browser security notes."),D("weekly-learning-log.csv","CSV spreadsheet","3 KB","Track exercises and outcomes."),D("reference-links.md","Markdown document","3 KB","Trusted documentation links.")],
 "11 - Backup & Baselines":[F("Linux","180 MB","Approved Linux snapshots."),F("Windows","220 MB","Approved Windows exports."),F("Router","64 MB","Router backup records."),D("backup-index.csv","CSV spreadsheet","4 KB","Backup date, device, hash and location."),D("restore-test-log.md","Markdown document","4 KB","Recovery tests and results."),D("backup-policy.md","Markdown document","3 KB","Backup frequency and retention.")],
 "12 - Templates":[D("asset-inventory-template.csv","CSV spreadsheet","2 KB","Reusable inventory columns."),D("risk-assessment-template.csv","CSV spreadsheet","2 KB","Reusable risk worksheet."),D("incident-report-template.md","Markdown document","4 KB","Incident report template."),D("security-review-template.md","Markdown document","4 KB","Security review template."),D("lab-config-template.json","JSON configuration","1 KB","Blank configuration without secrets."),D("weekly-audit-template.csv","CSV spreadsheet","2 KB","Weekly audit worksheet.")]
};
const gameDirs:Record<string,Entry[]>={
 "Ragnarok Online":ro,"Ragnarok Online Classic":ro,
 "Binaries":[D("GameLauncher.exe","Application","18.4 MB","Game launcher executable sample."),D("Ragexe.exe","Application","32.8 MB","Game client executable sample."),D("CrashReporter.exe","Application","2.1 MB","Crash diagnostic utility sample."),D("Network.dll","Application extension","840 KB","Network support library sample."),D("Audio.dll","Application extension","1.2 MB","Audio support library sample."),D("Renderer.dll","Application extension","3.4 MB","Graphics library sample.")],
 "Config":[D("clientinfo.xml","XML configuration","12 KB","Client and server configuration."),D("setup.ini","Configuration settings","8 KB","Launcher preferences."),D("savedata.ini","Configuration settings","3 KB","Saved client preferences."),D("serverlist.cfg","CFG configuration","2 KB","Server list.")],
 "Controller":[D("controller-mapping.json","JSON configuration","6 KB","Controller button mapping."),D("gamepad.ini","INI configuration","4 KB","Gamepad sensitivity and dead-zone."),D("keyboard.ini","INI configuration","3 KB","Keyboard input layout."),D("hotkeys.cfg","CFG configuration","5 KB","Hotkey profiles.")],
 "Settings":[D("graphics.cfg","CFG configuration","5 KB","Graphics and texture settings."),D("audio.cfg","CFG configuration","2 KB","Audio settings."),D("display.cfg","CFG configuration","2 KB","Display mode preferences."),D("controls.cfg","CFG configuration","4 KB","Mouse and keyboard controls."),D("performance.ini","INI configuration","3 KB","Performance preferences.")],
 "Data":[D("data.grf","GRF archive","4.82 GB","Game resource archive sample."),D("rdata.grf","GRF archive","1.58 GB","Additional resource archive sample."),D("patch.inf","Patch information","1 KB","Patch version metadata.")],
 "Screenshots":[D("screen_2026-11-22.png","PNG image","2.8 MB","In-game screenshot sample."),D("screen_2026-11-28.png","PNG image","3.1 MB","In-game screenshot sample.")],
 "Logs":[D("launcher.log","Log file","48 KB","Launcher update history."),D("client.log","Log file","126 KB","Client session log."),D("crash-report.txt","Text document","9 KB","Crash report sample.")],
 "Game Launchers":[D("LauncherHub.exe","Application","28 MB","Launcher sample entry."),D("launcher-settings.ini","Configuration settings","2 KB","Launcher preferences."),D("update-history.log","Log file","18 KB","Update history.")],
 "Emulators & Tools":[D("Emulator.exe","Application","42 MB","Emulator sample entry."),D("controller-profile.json","JSON configuration","5 KB","Controller profile."),D("readme.txt","Text document","2 KB","Tool notes.")],
 "Game Backups":[D("backup-manifest.json","JSON file","4 KB","Backup index."),D("restore-notes.md","Markdown document","3 KB","Restore instructions.")]
};
const other:Record<string,Entry[]>={
 Documents:[D("Personal Notes.txt","Text document","8 KB","Personal notes."),D("Project Ideas.md","Markdown document","12 KB","Project ideas.")],
 Downloads:[D("GameSetup.exe","Application","860 MB","Installer sample."),D("Controller_Pack.zip","Compressed archive","42 MB","Controller pack sample.")],
 Screenshots:[D("desktop_capture.png","PNG image","2.8 MB","Desktop capture."),D("workspace_preview.png","PNG image","3.2 MB","Workspace preview.")],
 Music:[D("Now Playing.m3u","Playlist","2 KB","Music playlist."),D("Audio Library.json","JSON file","4 KB","Music library index.")],
 Projects:[F("ZP MOTOR ENGINE PRO","42 MB","Motorcycle engine calculator project."),F("ZP BILL","28 MB","Workshop billing project."),F("MOTO DIAG","18 MB","Motorcycle diagnostics project.")],
 Linux:[D("baseline-snapshot.txt","Text document","12 KB","Linux baseline summary.")],
 Windows:[D("security-baseline.csv","CSV spreadsheet","8 KB","Windows baseline summary.")],
 Router:[D("router-config-backup.txt","Text document","12 KB","Sanitized router baseline example.")]
};
const templates:Record<string,string>={
 "README-START-HERE.md":["# HEXRUT SECURITY LAB","","Defensive workspace for systems you own or have explicit permission to assess.","","01 Security Lab — isolated practice environment and readiness checks.","02 Network & Asset Audit — authorized scope and asset records.","03 Linux & Windows — local system baseline checks.","04 Web Security — TLS and HTTP header review.","05 Incident Response — triage and recovery.","06 File & Malware Triage — read-only file identification.","07 Identity & Access — account and MFA reviews.","08 Reports & Evidence — findings and evidence records.","09 Tools & Utilities — local defensive helpers.","10 Learning & Notes — study materials.","11 Backup & Baselines — configuration backups.","12 Templates — reusable worksheets.","","Never store passwords, API keys or recovery codes here. Do not execute unknown files."].join("\n"),
 "authorized-scope.txt":["AUTHORIZED SECURITY REVIEW — SCOPE RECORD","","Owner / organization:","Approving contact:","Purpose:","Start date and time:","End date and time:","","Approved assets:","Hostnames / device names:","IP ranges:","Web domains:","","Explicit exclusions:","Third-party systems without written approval.","Personal accounts belonging to other people.","Production data outside the agreed scope.","","Approval reference:","Reviewer:","Notes:"].join("\n"),
 "lab-settings.json":JSON.stringify({workspace:"HEXRUT Security Lab",mode:"defensive-learning",default_scope:"owned-or-explicitly-authorized-systems",store_secrets:false,file_triage:{execute_unknown_files:false,hash_algorithm:"sha256"}},null,2),
 "sha256-inventory.py":[ "#!/usr/bin/env python3", '"""Create a SHA-256 inventory of files in a local folder. Reads files only."""', "from pathlib import Path","import argparse, hashlib, csv","","def digest(path):","    sha = hashlib.sha256()","    with path.open('rb') as stream:","        for chunk in iter(lambda: stream.read(1024 * 1024), b''):","            sha.update(chunk)","    return sha.hexdigest()","","def main():","    parser = argparse.ArgumentParser(description='Local SHA-256 inventory')","    parser.add_argument('folder', type=Path)","    parser.add_argument('--output', type=Path, default=Path('sha256-inventory.csv'))","    args = parser.parse_args()","    if not args.folder.is_dir(): parser.error('Folder not found')","    rows = []","    for path in sorted(args.folder.rglob('*')):","        if path.is_file():","            try: rows.append((str(path), path.stat().st_size, digest(path)))","            except OSError as exc: rows.append((str(path), 'ERROR', str(exc)))","    with args.output.open('w', newline='', encoding='utf-8') as out:","        writer = csv.writer(out); writer.writerow(['path','size_bytes','sha256']); writer.writerows(rows)","    print('Wrote', len(rows), 'records to', args.output)","","if __name__ == '__main__': main()"].join("\n"),
 "system-inventory.py":["#!/usr/bin/env python3",'"""Display basic information about the current local computer."""',"import platform, socket, sys","","print('LOCAL SYSTEM INVENTORY')","print('Hostname:', socket.gethostname())","print('OS:', platform.platform())","print('Machine:', platform.machine())","print('Python:', sys.version.split()[0])"].join("\n"),
 "parse-auth-log.py":["#!/usr/bin/env python3",'"""Summarize failed-login entries from a local Linux auth log."""',"from pathlib import Path","from collections import Counter","import argparse, re","","pattern = re.compile(r'Failed password for (?:invalid user )?(\\S+) from (\\S+)')","parser = argparse.ArgumentParser(description='Local auth log summary')","parser.add_argument('logfile', type=Path)","args = parser.parse_args()","if not args.logfile.is_file(): parser.error('Log file not found')","users, sources = Counter(), Counter()","for line in args.logfile.read_text(errors='replace').splitlines():","    match = pattern.search(line)","    if match: users[match.group(1)] += 1; sources[match.group(2)] += 1","print('Top source addresses:', sources.most_common(15))","print('Account names:', users.most_common(15))"].join("\n"),
 "security-headers-check.py":["#!/usr/bin/env python3",'"""Read common HTTP security headers from an authorized HTTPS site."""',"from urllib.request import Request, urlopen","import argparse","","headers = ['Strict-Transport-Security','Content-Security-Policy','X-Content-Type-Options','X-Frame-Options','Referrer-Policy','Permissions-Policy']","parser = argparse.ArgumentParser()","parser.add_argument('url', help='HTTPS URL you are authorized to review')","url = parser.parse_args().url","if not url.startswith('https://'): parser.error('Use an https:// URL')","request = Request(url, headers={'User-Agent':'HEXRUT-Header-Review/1.0'})","with urlopen(request, timeout=10) as response:","    print('HTTP status:', response.status)","    for key in headers: print(key + ':', response.headers.get(key, 'NOT PRESENT'))"].join("\n"),
 "linux-baseline-audit.sh":["#!/usr/bin/env bash","# Read-only Linux baseline checks; this script does not change settings.","set -u","echo \"=== SYSTEM ===\"","hostnamectl 2>/dev/null || hostname","echo \"=== FIREWALL STATUS ===\"","if command -v ufw >/dev/null 2>&1; then ufw status verbose; elif command -v firewall-cmd >/dev/null 2>&1; then firewall-cmd --state; else echo \"No supported firewall command found.\"; fi","echo \"=== SSH ROOT LOGIN SETTING ===\"","if [ -r /etc/ssh/sshd_config ]; then grep -Ei \"^[[:space:]]*PermitRootLogin[[:space:]]+\" /etc/ssh/sshd_config || echo \"Setting not explicitly present.\"; else echo \"SSH config not available.\"; fi","echo \"Informational report only. Review before making changes.\""].join("\n"),
 "windows-baseline-audit.ps1":["# Read-only Windows baseline report. No settings are changed.","Write-Host \"=== WINDOWS SYSTEM ===\"","Get-ComputerInfo | Select-Object CsName, WindowsProductName, WindowsVersion, OsBuildNumber","Write-Host \"=== FIREWALL PROFILES ===\"","Get-NetFirewallProfile -ErrorAction SilentlyContinue | Select-Object Name, Enabled, DefaultInboundAction, DefaultOutboundAction | Format-Table -AutoSize","Write-Host \"=== DEFENDER STATUS ===\"","Get-MpComputerStatus -ErrorAction SilentlyContinue | Select-Object AntivirusEnabled, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated | Format-List"].join("\n"),
 "tls-certificate-check.py":["#!/usr/bin/env python3",'"""Display TLS certificate metadata for a hostname you are authorized to review."""',"import argparse, socket, ssl","from datetime import datetime","","parser = argparse.ArgumentParser(description='Read-only TLS certificate review')","parser.add_argument('hostname')","parser.add_argument('--port', type=int, default=443)","args = parser.parse_args()","context = ssl.create_default_context()","with socket.create_connection((args.hostname, args.port), timeout=8) as raw:","    with context.wrap_socket(raw, server_hostname=args.hostname) as conn:","        cert = conn.getpeercert()","        print('TLS version:', conn.version())","        print('Subject:', cert.get('subject'))","        print('Issuer:', cert.get('issuer'))","        expiry = cert.get('notAfter')","        if expiry:","            parsed = datetime.strptime(expiry, '%b %d %H:%M:%S %Y %Z')","            print('Certificate expires:', parsed.isoformat())"].join("\n"),
 "network-scope-template.txt":["AUTHORIZED NETWORK REVIEW — SCOPE","","Owner / approving contact:","Purpose:","Review window:","Reviewer:","","Approved hostnames:","Approved IP ranges:","Excluded systems:","Permitted checks:","Prohibited actions:","Emergency contact:","Approval reference:","","Do not test systems outside written scope."].join("\n"),
 "web-security-review.md":["# WEB SECURITY REVIEW","","For a website you own or are authorized to review.","","- Confirm HTTPS is enabled and redirects are correct.","- Review certificate validity and renewal monitoring.","- Review Content-Security-Policy and frame restrictions.","- Review HSTS, Referrer-Policy and Permissions-Policy.","- Check cookies for Secure, HttpOnly and SameSite where applicable.","- Confirm software and dependencies are maintained.","- Record evidence and remediation owners.","- Avoid testing outside the approved scope."].join("\n"),
 "first-response-checklist.md":["# FIRST RESPONSE CHECKLIST","","1. Record who reported the issue and the time received.","2. Identify potentially affected devices and accounts.","3. Notify the approved incident owner.","4. Preserve relevant logs and screenshots.","5. Record timestamps and time zones.","6. Do not delete suspected evidence.","7. Follow the approved containment plan.","8. Document every action and decision.","9. Confirm recovery and follow-up monitoring."].join("\n"),
 "mfa-rollout-checklist.md":["# MULTI-FACTOR AUTHENTICATION ROLLOUT","","- List the accounts and services in scope.","- Identify account owners and recovery contacts.","- Select an approved MFA method.","- Enable MFA for administrator accounts first.","- Provide recovery guidance to account owners.","- Store recovery codes securely outside this workspace.","- Verify enrollment and document exceptions.","- Review access regularly."].join("\n"),
 "evidence-log-template.md":["# EVIDENCE LOG","","Evidence ID | Date/time + zone | Collected by | Source | SHA-256 | Storage location","EV-001 | YYYY-MM-DD HH:MM UTC+08 | Reviewer | Approved source | Add hash | Restricted folder","","Preserve originals and record every transfer or handling step."].join("\n"),
 "incident-timeline.csv":["timestamp,timezone,event,source,action_taken,owner,notes","YYYY-MM-DD HH:MM,UTC+08,Example event,Approved log,Recorded,Owner,Example only"].join("\n"),
 "security-tools-index.csv":["tool_name,category,purpose,scope,notes","sha256-inventory.py,File integrity,Calculate local SHA-256 hashes,Local files,Read-only","system-inventory.py,Asset inventory,Display local system details,Local computer,Read-only","security-headers-check.py,Web configuration,Read common HTTP headers,Authorized HTTPS site,Read-only"].join("\n"),
 "risk-assessment-template.csv":["risk_id,asset,description,likelihood,impact,treatment,owner,status","R-001,Example asset,Example risk,Low,Low,Review,Owner,Open"].join("\n"),
 "weekly-audit-template.csv":["date,asset,check,status,evidence,owner,follow_up","YYYY-MM-DD,Example device,Firewall enabled,Pending,Add reference,Owner,YYYY-MM-DD"].join("\n"),
 "cookie-review-template.csv":["cookie_name,secure,httponly,samesite,purpose,notes","example_cookie,Yes,Yes,Lax,Session,Example only"].join("\n"),
 "incident-response-playbook.md":["# INCIDENT RESPONSE PLAYBOOK","","## Prepare","- Confirm the incident owner and escalation contacts.","- Confirm affected assets and approved scope.","- Ensure backups and recovery procedures exist.","","## Identify","- Record what was reported and when.","- Preserve logs and screenshots with timestamps.","","## Contain","- Follow the approved response plan.","- Isolate affected systems only with owner approval.","- Do not delete possible evidence.","","## Recover","- Confirm the cause before making changes.","- Restore from a known-good backup when appropriate.","- Patch and rotate affected credentials using approved procedures.","","## Learn","- Record impact, actions and lessons learned."].join("\n"),
 "security-assessment-report.md":["# SECURITY ASSESSMENT REPORT","","## Executive summary","Summarize purpose and outcome.","","## Scope and authorization","List approved assets, review dates and exclusions.","","## Findings","For each item include title, severity, asset, evidence, remediation owner and target date.","","## Limitations","Describe what was not assessed.","","## Retest and closure","Record remediation validation and closure date."].join("\n"),
 "password-policy-template.md":["# ACCOUNT AND PASSWORD POLICY","","- Use a unique password for each service.","- Enable multi-factor authentication where available.","- Use an approved password manager.","- Never share passwords or recovery codes.","- Remove access when it is no longer needed.","- Review administrator accounts regularly.","- Never store live credentials in this workspace."].join("\n"),
 "asset-inventory.csv":"asset_name,owner,device_type,operating_system,ip_address,purpose,last_review,status\nrouter-home,owner,router,firmware-managed,192.168.1.1,Home gateway,YYYY-MM-DD,example\nlaptop-main,owner,laptop,Windows,192.168.1.20,Personal workstation,YYYY-MM-DD,example\n",
 "findings-register.csv":"finding_id,title,severity,asset,evidence,remediation_owner,status,target_date\nF-001,Example: MFA not enabled,Medium,Example account,Review record,Account owner,Open,YYYY-MM-DD\n",
 "access-review.csv":"account,owner,role,mfa_enabled,last_review,approved_by,next_review\nexample-admin,system-owner,Administrator,Yes,YYYY-MM-DD,owner,YYYY-MM-DD\n"
};
const movies:Movie[]=[
 {title:"Dune: Part Two",year:"2024",genre:"Sci-Fi",quality:"4K",duration:"2h 46m",synopsis:"A sweeping science-fiction adventure set across a vast desert world.",path:"Movies / Sci-Fi / Dune Part Two (2024).mkv",art:"poster-dune",initials:"DUNE"},
 {title:"Godzilla x Kong",year:"2024",genre:"Action",quality:"1080p",duration:"1h 55m",synopsis:"Two legendary titans face a new threat emerging from deep within the planet.",path:"Movies / Action / Godzilla x Kong (2024).mkv",art:"poster-titan",initials:"G×K"},
 {title:"The Wild Robot",year:"2024",genre:"Animation",quality:"1080p",duration:"1h 42m",synopsis:"A robot learns to survive in the wilderness and forms an unexpected bond.",path:"Movies / Animation / The Wild Robot (2024).mkv",art:"poster-robot",initials:"WILD"},
 {title:"Kingdom of the Planet of the Apes",year:"2024",genre:"Adventure",quality:"1080p",duration:"2h 25m",synopsis:"A new generation rises as the legacy of Caesar shapes the future.",path:"Movies / Adventure / Kingdom (2024).mkv",art:"poster-kingdom",initials:"KINGDOM"},
 {title:"Furiosa",year:"2024",genre:"Action",quality:"1080p",duration:"2h 28m",synopsis:"A young Furiosa is drawn into a brutal world ruled by rival warlords.",path:"Movies / Action / Furiosa (2024).mkv",art:"poster-furiosa",initials:"FURIOSA"},
 {title:"Kung Fu Panda 4",year:"2024",genre:"Animation",quality:"1080p",duration:"1h 34m",synopsis:"Po faces a new challenge and searches for the next Dragon Warrior.",path:"Movies / Animation / Kung Fu Panda 4 (2024).mkv",art:"poster-panda",initials:"PANDA"},
 {title:"The Creator",year:"2023",genre:"Sci-Fi",quality:"1080p",duration:"2h 13m",synopsis:"A future shaped by artificial intelligence becomes a personal mission.",path:"Movies / Sci-Fi / The Creator (2023).mkv",art:"poster-creator",initials:"CREATOR"},
 {title:"Avatar: The Way of Water",year:"2022",genre:"Adventure",quality:"4K",duration:"3h 12m",synopsis:"A family seeks refuge and discovers new worlds beneath the ocean.",path:"Movies / Adventure / Avatar (2022).mkv",art:"poster-avatar",initials:"AVATAR"}
];
const genres=["All","Action","Adventure","Animation","Sci-Fi"];

function contents(path:string):Entry[]{
 if(path==="Home")return root;
 if(path==="Games")return games;
 if(path==="Games/Ragnarok Online"||path==="Games/Ragnarok Online Classic")return ro;
 if(path.startsWith("Games/"))return gameDirs[path.split("/").pop()||""]||[];
 if(path==="Hacking & Cybersecurity")return cyber;
 if(path.startsWith("Hacking & Cybersecurity/"))return cyberDirs[path.split("/").pop()||""]||[];
 return other[path]||[];
}
function Glyph({name,isFolder}:{name:string;isFolder:boolean}){
 if(isFolder)return <Folder size={18}/>;
 const ext=name.split(".").pop()?.toLowerCase();
 if(ext==="exe")return <Monitor size={17}/>;
 if(ext==="json")return <FileJson size={17}/>;
 if(["ini","cfg","xml","log","ps1","sh"].includes(ext||""))return <Settings2 size={17}/>;
 if(["dll","grf","zip"].includes(ext||""))return <FileArchive size={17}/>;
 if(["png","jpg","jpeg"].includes(ext||""))return <FileImage size={17}/>;
 if(["py","ts","tsx","js"].includes(ext||""))return <FileCode2 size={17}/>;
 if(["txt","md","csv"].includes(ext||""))return <FileText size={17}/>;
 return <File size={17}/>;
}

export default function FileExplorer(){
 const [path,setPath]=useState("Home");
 const [selected,setSelected]=useState<Entry|null>(root[0]);
 const [query,setQuery]=useState("");
 const [genre,setGenre]=useState("All");
 const [movie,setMovie]=useState<Movie>(movies[0]);
 const [view,setView]=useState<"list"|"grid">("list");
 const [preview,setPreview]=useState<{name:string;body:string}|null>(null);
 const isMovies=path==="Movies";
 const isCyber=path==="Hacking & Cybersecurity"||path.startsWith("Hacking & Cybersecurity/");
 const parts=path.split("/");
 const parent=path==="Home"?"Home":(path.includes("/")?parts.slice(0,-1).join("/"):"Home");
 const entries=useMemo(()=>contents(path).filter(x=>x.name.toLowerCase().includes(query.toLowerCase())),[path,query]);
 const movieResults=useMemo(()=>movies.filter(x=>(genre==="All"||x.genre===genre)&&(x.title+" "+x.genre+" "+x.year).toLowerCase().includes(query.toLowerCase())),[genre,query]);
 const go=(next:string)=>{setPath(next);setQuery("");setSelected(null);setPreview(null);};
 const open=(entry:Entry)=>entry.kind==="folder"?go(path==="Home"?entry.name:path+"/"+entry.name):setSelected(entry);
 const download=(name:string,body:string)=>{
  const blob=new Blob([body],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);
  const a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);
 };
 const showFile=(entry:Entry)=>{
  const body=templates[entry.name]||("# "+entry.name+"\n\n"+entry.detail+"\n\nStarter template preview from HEXRUT local library.");
  setPreview({name:entry.name,body});
 };
 return <div className="explorer-shell">
  <aside className="explorer-sidebar">
   <div className="explorer-side-title">QUICK ACCESS</div>
   <button className={path==="Home"?"explorer-nav active":"explorer-nav"} onClick={()=>go("Home")}><Home size={16}/>Home</button>
   <button className={path.startsWith("Games")?"explorer-nav active":"explorer-nav"} onClick={()=>go("Games")}><Gamepad2 size={16}/>Games<span>05</span></button>
   <button className={isMovies?"explorer-nav active":"explorer-nav"} onClick={()=>go("Movies")}><Film size={16}/>Movies<span>08</span></button>
   <button className={isCyber?"explorer-nav active":"explorer-nav"} onClick={()=>go("Hacking & Cybersecurity")}><ShieldCheck size={16}/>Hacking &amp; Cybersecurity<span>12</span></button>
   <button className="explorer-nav" onClick={()=>go("Documents")}><FileText size={16}/>Documents</button>
   <button className="explorer-nav" onClick={()=>go("Downloads")}><HardDrive size={16}/>Downloads</button>
   <div className="explorer-side-divider"/>
   <div className="explorer-side-title">THIS PC</div>
   <div className="explorer-drive"><HardDrive size={16}/><div><b>Local Disk (C:)</b><small>142 GB free of 512 GB</small><i><em/></i></div></div>
   <div className="explorer-side-foot"><span className="drive-dot"/>HEXRUT LOCAL LIBRARY</div>
  </aside>
  <section className="explorer-main">
   <div className="explorer-toolbar">
    <div className="explorer-arrows"><button title="Back" disabled={path==="Home"} onClick={()=>go(parent)}><ArrowLeft size={16}/></button><button title="Forward" disabled><ArrowRight size={16}/></button><button title="Up" disabled={path==="Home"} onClick={()=>go(parent)}><ArrowUp size={16}/></button></div>
    <div className="explorer-address"><Home size={14}/>{parts.map((part,i)=><span className="explorer-crumb" key={part+i}><ChevronRight size={12}/><button onClick={()=>go(parts.slice(0,i+1).join("/"))}>{part}</button></span>)}</div>
    <label className="explorer-search"><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={isMovies?"Search movies...":"Search this folder..."}/></label>
   </div>
   {isMovies?<div className="movie-library">
    <div className="movie-hero"><div><div className="movie-eyebrow"><Film size={14}/>PERSONAL MEDIA LIBRARY</div><h2>Movies <span>&amp; Series</span></h2><p>Browse a catalogue arranged by genre, year, quality and subtitle.</p></div><div className="movie-hero-count"><b>08</b><small>LIBRARY TITLES</small></div></div>
    <div className="movie-nav-row"><div className="movie-categories">{genres.map(g=><button key={g} className={genre===g?"active":""} onClick={()=>setGenre(g)}>{g}</button>)}</div><button className="movie-sort"><SlidersHorizontal size={14}/>Recently added</button></div>
    <div className="movie-section-heading"><div><span>YOUR COLLECTION</span><h3>Featured movies</h3></div><small>{movieResults.length} titles</small></div>
    <div className="movie-content-grid"><div className="movie-grid">{movieResults.map(m=><button key={m.title} className={movie.title===m.title?"movie-card selected":"movie-card"} onClick={()=>setMovie(m)}><div className={"movie-poster "+m.art}><span className="movie-poster-brand">HEXRUT <i>CINEMA</i></span><b>{m.initials}</b><small>{m.title}</small><em>Malay Subtitle</em></div><div className="movie-card-meta"><b>{m.title}</b><span>{m.year} <i>•</i> {m.genre}</span></div></button>)}{!movieResults.length&&<div className="movie-empty">No titles match this search.</div>}</div>
     <aside className="movie-details"><div className={"movie-detail-poster "+movie.art}><b>{movie.initials}</b></div><div className="movie-detail-label">SELECTED TITLE</div><h3>{movie.title}</h3><div className="movie-detail-tags"><span>{movie.year}</span><span>{movie.genre}</span><span>{movie.quality}</span></div><p>{movie.synopsis}</p><div className="movie-detail-line"><span>Duration</span><b>{movie.duration}</b></div><div className="movie-detail-line"><span>Subtitle</span><b>Malay Subtitle</b></div><div className="movie-detail-line"><span>Quality</span><b>{movie.quality}</b></div><div className="movie-location"><Info size={14}/><span>{movie.path}</span></div><small className="movie-local-note">SAMPLE CATALOGUE ENTRY · PREVIEW DATA</small></aside>
    </div>
   </div>:<div className="explorer-file-area">
    <div className="explorer-file-head"><div><span>LOCATION</span><h2>{parts[parts.length-1]==="Home"?"This PC":parts[parts.length-1]}</h2><p>{path.startsWith("Games/")?"Game installation structure · application, config and controller files":isCyber?"Defensive security workspace · tools, templates and audit records":"Browse folders, files and application resources."}</p></div><div className="explorer-view-toggle"><button className={view==="list"?"active":""} onClick={()=>setView("list")} title="List view"><List size={15}/></button><button className={view==="grid"?"active":""} onClick={()=>setView("grid")} title="Grid view"><Grid3X3 size={15}/></button><button title="More options"><MoreHorizontal size={16}/></button></div></div>
    {path.startsWith("Games")&&<div className="game-sample-note"><Info size={14}/><span>GAME FOLDER LAYOUT PREVIEW · Executables and file sizes shown here are sample entries, not installed or runnable game binaries.</span></div>}{isCyber&&<div className="cyber-scope-note"><ShieldCheck size={15}/><span><b>DEFENSIVE SECURITY LAB</b> · Use only on systems you own or have written permission to assess. No live credentials are stored here.</span></div>}
    <div className="explorer-column-head"><span>Name</span><span>Type</span><span>Size</span><span>Date modified</span></div>
    <div className={view==="grid"?"explorer-entries grid":"explorer-entries"}>{entries.map(entry=><button key={entry.name} className={selected?.name===entry.name?"explorer-entry selected":"explorer-entry"} onClick={()=>setSelected(entry)} onDoubleClick={()=>open(entry)}><span className={"explorer-entry-name "+entry.kind}><Glyph name={entry.name} isFolder={entry.kind==="folder"}/><b>{entry.name}</b></span><span className="explorer-entry-type">{entry.type}</span><span className="explorer-entry-size">{entry.size}</span><span className="explorer-entry-date">{entry.modified}</span>{entry.kind==="folder"&&<span className="explorer-open-hint">Double-click to open</span>}</button>)}{!entries.length&&<div className="explorer-empty">This folder is empty or no matching files were found.</div>}</div>
    <div className="explorer-status"><span>{entries.length} items</span><span><Check size={12}/>Local preview library</span></div>
    <aside className="explorer-info">{selected?<><div className="explorer-info-icon"><Glyph name={selected.name} isFolder={selected.kind==="folder"}/></div><div className="explorer-info-copy"><b>{selected.name}</b><span>{selected.type} · {selected.size}</span><p>{selected.detail}</p><div className="explorer-info-actions">{selected.kind==="folder"?<button onClick={()=>open(selected)}>OPEN FOLDER</button>:<button onClick={()=>showFile(selected)}>PREVIEW FILE</button>}{selected.kind==="file"&&<button className="secondary" onClick={()=>download(selected.name,templates[selected.name]||("# "+selected.name+String.fromCharCode(10,10)+selected.detail+String.fromCharCode(10,10)+"Starter template. Add only approved system information; never save passwords or tokens here."))}><Download size={12}/>DOWNLOAD SAMPLE FILE</button>}</div></div></>:<><Info size={16}/><span>Select an item to view its details.</span></>}</aside>
   </div>}
  </section>
  {preview&&<div className="file-preview-scrim" onMouseDown={e=>{if(e.target===e.currentTarget)setPreview(null);}}><section className="file-preview-window"><header><div><FileCode2 size={15}/><b>{preview.name}</b></div><button onClick={()=>setPreview(null)} aria-label="Close preview"><X size={17}/></button></header><pre>{preview.body}</pre><footer><span>TEXT PREVIEW · REVIEW BEFORE USE</span><button onClick={()=>download(preview.name,preview.body)}><Download size={13}/>Download file</button></footer></section></div>}
 </div>;
}
