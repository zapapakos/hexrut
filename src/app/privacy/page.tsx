import Link from "next/link";
import { ShieldCheck } from "lucide-react";
export default function PrivacyPage(){
 return <main className="privacy-screen"><Link href="/" className="auth-back">← Back to hexrut OS</Link><article className="privacy-card"><ShieldCheck size={28}/><span className="eyebrow">hexrut OS / PRIVACY</span><h1>Visitor privacy notice</h1>
 <p>hexrut OS records basic website visit information to understand site usage and protect the service. When visitor logging is enabled and storage is configured, the server may record IP address, visit time, page path, browser user-agent, device category, approximate country when provided by the hosting platform, referrer and a temporary session identifier.</p>
 <h2>Purpose and access</h2><p>These records are used for basic traffic review, troubleshooting and abuse prevention. Visitor records are available only to authenticated administrators and are not shown publicly.</p>
 <h2>Retention</h2><p>Visitor records are automatically removed after 90 days. An administrator can also clear stored visitor logs manually.</p>
 <h2>Storage status</h2><p>Logging is not considered active until a PostgreSQL database connection is configured. If database storage is unavailable, the site does not claim that a visit has been saved.</p>
 <p className="privacy-updated">Last updated: 4 December 2026</p></article></main>;
}
