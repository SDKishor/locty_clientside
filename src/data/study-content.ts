export interface StudyTopic {
  id: string;
  domain: string;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  bookmarked?: boolean;
}

export const studyTopics: StudyTopic[] = [
  {
    id: "st1",
    domain: "threats",
    title: "Understanding Malware Types",
    summary: "Learn about viruses, worms, trojans, ransomware, and other malware categories.",
    content: `## Malware Classification\n\n**Virus** — Requires a host file and user interaction to spread.\n\n**Worm** — Self-replicating; spreads across networks without user interaction.\n\n**Trojan** — Disguised as legitimate software; does not self-replicate.\n\n**Ransomware** — Encrypts data and demands payment for decryption.\n\n**Rootkit** — Hides deep in the OS to maintain persistent access.\n\n**Spyware** — Secretly monitors user activity and collects data.\n\n### Key Differences\n| Type | Self-Replicates | Needs Host | User Action |\n|------|----------------|------------|-------------|\n| Virus | Yes | Yes | Yes |\n| Worm | Yes | No | No |\n| Trojan | No | No | Yes |`,
    tags: ["malware", "virus", "worm", "trojan"],
  },
  {
    id: "st2",
    domain: "threats",
    title: "Social Engineering Attacks",
    summary: "Phishing, vishing, smishing, pretexting, and other human-layer attacks.",
    content: `## Social Engineering\n\nSocial engineering exploits human psychology rather than technical vulnerabilities.\n\n**Phishing** — Fraudulent emails mimicking legitimate sources.\n\n**Spear Phishing** — Targeted phishing aimed at specific individuals.\n\n**Whaling** — Phishing targeting C-level executives.\n\n**Vishing** — Voice-based phishing over phone calls.\n\n**Smishing** — SMS-based phishing attacks.\n\n**Pretexting** — Creating a fabricated scenario to extract information.\n\n### Defense Strategies\n- Security awareness training\n- Email filtering and DMARC/SPF/DKIM\n- Multi-factor authentication\n- Verification procedures for sensitive requests`,
    tags: ["social-engineering", "phishing", "human-factor"],
  },
  {
    id: "st3",
    domain: "architecture",
    title: "Zero Trust Architecture",
    summary: "Never trust, always verify — the modern approach to network security.",
    content: `## Zero Trust Model\n\nZero Trust eliminates implicit trust based on network location.\n\n### Core Principles\n1. **Verify explicitly** — Always authenticate and authorize\n2. **Least privilege access** — Just-in-time and just-enough access\n3. **Assume breach** — Minimize blast radius and segment access\n\n### Implementation Components\n- **Identity Provider (IdP)** — Central authentication\n- **Micro-segmentation** — Granular network boundaries\n- **Continuous monitoring** — Real-time trust evaluation\n- **Policy Engine** — Dynamic access decisions\n\n### Benefits\n- Reduced attack surface\n- Better visibility into network traffic\n- Improved compliance posture`,
    tags: ["zero-trust", "architecture", "access-control"],
  },
  {
    id: "st4",
    domain: "operations",
    title: "Incident Response Lifecycle",
    summary: "The six phases of incident response following NIST guidelines.",
    content: `## NIST Incident Response Phases\n\n### 1. Preparation\n- Develop IR plan and playbooks\n- Train the IR team\n- Deploy detection tools\n\n### 2. Identification\n- Detect and validate incidents\n- Classify severity level\n- Document initial findings\n\n### 3. Containment\n- **Short-term**: Isolate affected systems\n- **Long-term**: Apply temporary fixes\n\n### 4. Eradication\n- Remove malware and artifacts\n- Patch vulnerabilities\n- Reset compromised credentials\n\n### 5. Recovery\n- Restore systems from clean backups\n- Monitor for re-infection\n- Gradually return to production\n\n### 6. Lessons Learned\n- Post-incident review\n- Update procedures and tools\n- Document for future reference`,
    tags: ["incident-response", "nist", "operations"],
  },
  {
    id: "st5",
    domain: "governance",
    title: "Risk Management Frameworks",
    summary: "Understanding risk assessment, mitigation, and response strategies.",
    content: `## Risk Management\n\n### Risk Formula\n**Risk = Threat × Vulnerability × Impact**\n\n### Risk Response Strategies\n- **Avoidance** — Eliminate the risk entirely\n- **Mitigation** — Reduce likelihood or impact\n- **Transference** — Shift risk to third party (insurance)\n- **Acceptance** — Acknowledge and monitor\n\n### Frameworks\n- **NIST RMF** — Federal risk management standard\n- **ISO 27005** — International risk management\n- **FAIR** — Quantitative risk analysis\n\n### Key Concepts\n- **Inherent Risk** — Risk before controls\n- **Residual Risk** — Risk after controls\n- **Risk Register** — Document tracking all identified risks\n- **Risk Appetite** — Amount of risk organization accepts`,
    tags: ["risk", "governance", "frameworks"],
  },
  {
    id: "st6",
    domain: "general",
    title: "The CIA Triad",
    summary: "Confidentiality, Integrity, and Availability — the foundation of security.",
    content: `## CIA Triad\n\n### Confidentiality\nEnsuring data is accessible only to authorized users.\n- **Controls**: Encryption, access controls, data classification\n- **Threats**: Eavesdropping, data breaches, shoulder surfing\n\n### Integrity\nEnsuring data is accurate and unaltered.\n- **Controls**: Hashing, digital signatures, version control\n- **Threats**: MITM attacks, data tampering, malware\n\n### Availability\nEnsuring systems and data are accessible when needed.\n- **Controls**: Redundancy, backups, load balancing, DDoS protection\n- **Threats**: DDoS attacks, hardware failure, natural disasters\n\n### Additional Concepts\n- **Non-repudiation** — Cannot deny an action (digital signatures)\n- **AAA** — Authentication, Authorization, Accounting`,
    tags: ["cia-triad", "fundamentals", "concepts"],
  },
];
