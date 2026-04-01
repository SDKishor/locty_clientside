export interface Question {
  id: string;
  domain: string;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  tags: string[];
}

export const domains = [
  { id: "threats", name: "Threats, Vulnerabilities & Mitigations", icon: "Shield", color: "cyber-green", progress: 0 },
  { id: "architecture", name: "Security Architecture", icon: "Building", color: "cyber-blue", progress: 0 },
  { id: "operations", name: "Security Operations", icon: "Activity", color: "cyber-purple", progress: 0 },
  { id: "governance", name: "Security Program Management", icon: "FileCheck", color: "cyber-orange", progress: 0 },
  { id: "general", name: "General Security Concepts", icon: "Lock", color: "cyber-green", progress: 0 },
];

export const questions: Question[] = [
  // Threats domain
  {
    id: "t1",
    domain: "threats",
    topic: "Malware Types",
    difficulty: "easy",
    question: "Which type of malware disguises itself as legitimate software to trick users into installing it?",
    options: ["Worm", "Trojan", "Ransomware", "Rootkit"],
    correctAnswer: 1,
    explanation: "A Trojan horse disguises itself as legitimate software. Unlike worms, it doesn't self-replicate and relies on user interaction to execute.",
    tags: ["malware", "trojan", "social-engineering"],
  },
  {
    id: "t2",
    domain: "threats",
    topic: "Social Engineering",
    difficulty: "easy",
    question: "What type of attack uses fraudulent emails to steal sensitive information?",
    options: ["Vishing", "Phishing", "Smishing", "Whaling"],
    correctAnswer: 1,
    explanation: "Phishing uses fraudulent emails. Vishing uses voice calls, smishing uses SMS, and whaling targets high-profile individuals.",
    tags: ["social-engineering", "phishing"],
  },
  {
    id: "t3",
    domain: "threats",
    topic: "Network Attacks",
    difficulty: "medium",
    question: "In a man-in-the-middle (MITM) attack, the attacker intercepts communication between two parties. Which protocol best mitigates this?",
    options: ["HTTP", "FTP", "TLS/SSL", "Telnet"],
    correctAnswer: 2,
    explanation: "TLS/SSL encrypts communications and provides certificate-based authentication, making MITM attacks significantly harder to execute.",
    tags: ["network", "mitm", "encryption"],
  },
  {
    id: "t4",
    domain: "threats",
    topic: "Vulnerability Scanning",
    difficulty: "medium",
    question: "What is the primary difference between a vulnerability scan and a penetration test?",
    options: [
      "Vulnerability scans are more expensive",
      "Penetration tests only scan for open ports",
      "Vulnerability scans identify weaknesses; penetration tests exploit them",
      "They are the same thing"
    ],
    correctAnswer: 2,
    explanation: "Vulnerability scans identify and report potential weaknesses, while penetration tests actively attempt to exploit those vulnerabilities to assess real-world impact.",
    tags: ["vulnerability", "pentest", "assessment"],
  },
  {
    id: "t5",
    domain: "threats",
    topic: "Cryptographic Attacks",
    difficulty: "hard",
    question: "Which attack targets the collision resistance property of a hash function?",
    options: ["Rainbow table attack", "Birthday attack", "Brute force attack", "Dictionary attack"],
    correctAnswer: 1,
    explanation: "A birthday attack exploits the mathematics behind the birthday problem to find two inputs that produce the same hash output (collision).",
    tags: ["cryptography", "hash", "attack"],
  },
  // Architecture domain
  {
    id: "a1",
    domain: "architecture",
    topic: "Network Security",
    difficulty: "easy",
    question: "What is the primary purpose of a DMZ (Demilitarized Zone) in network architecture?",
    options: [
      "To provide wireless access",
      "To host public-facing services while protecting the internal network",
      "To store backup data",
      "To monitor network traffic"
    ],
    correctAnswer: 1,
    explanation: "A DMZ is a network segment that sits between the external (internet) and internal networks, hosting public-facing services like web and mail servers while adding a layer of protection.",
    tags: ["network", "dmz", "architecture"],
  },
  {
    id: "a2",
    domain: "architecture",
    topic: "Zero Trust",
    difficulty: "medium",
    question: "Which principle is at the core of a Zero Trust security model?",
    options: [
      "Trust but verify",
      "Never trust, always verify",
      "Trust internal networks",
      "Perimeter-based security"
    ],
    correctAnswer: 1,
    explanation: "Zero Trust operates on 'never trust, always verify' — every access request is authenticated and authorized regardless of network location.",
    tags: ["zero-trust", "architecture", "access-control"],
  },
  {
    id: "a3",
    domain: "architecture",
    topic: "Cloud Security",
    difficulty: "medium",
    question: "In the shared responsibility model, who is responsible for securing data stored in a public cloud IaaS environment?",
    options: [
      "The cloud provider only",
      "The customer only",
      "Both equally",
      "Neither — it's automatic"
    ],
    correctAnswer: 1,
    explanation: "In IaaS, the cloud provider secures infrastructure, but the customer is responsible for securing their data, applications, and OS configurations.",
    tags: ["cloud", "iaas", "shared-responsibility"],
  },
  {
    id: "a4",
    domain: "architecture",
    topic: "Encryption",
    difficulty: "hard",
    question: "Which key exchange protocol allows two parties to establish a shared secret over an insecure channel?",
    options: ["RSA", "AES", "Diffie-Hellman", "SHA-256"],
    correctAnswer: 2,
    explanation: "Diffie-Hellman enables two parties to generate a shared secret key over an insecure channel without transmitting the key itself.",
    tags: ["cryptography", "key-exchange", "diffie-hellman"],
  },
  // Operations domain
  {
    id: "o1",
    domain: "operations",
    topic: "Incident Response",
    difficulty: "easy",
    question: "What is the correct order of the incident response process?",
    options: [
      "Containment, Identification, Eradication, Recovery",
      "Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned",
      "Detection, Response, Recovery",
      "Prevention, Detection, Correction"
    ],
    correctAnswer: 1,
    explanation: "The NIST incident response lifecycle follows: Preparation → Identification → Containment → Eradication → Recovery → Lessons Learned.",
    tags: ["incident-response", "nist", "process"],
  },
  {
    id: "o2",
    domain: "operations",
    topic: "Log Management",
    difficulty: "medium",
    question: "What is a SIEM system primarily used for?",
    options: [
      "Encrypting network traffic",
      "Aggregating and analyzing security logs from multiple sources",
      "Blocking malware",
      "Managing user accounts"
    ],
    correctAnswer: 1,
    explanation: "A Security Information and Event Management (SIEM) system collects, aggregates, and analyzes log data from multiple sources to detect security threats and incidents.",
    tags: ["siem", "logging", "monitoring"],
  },
  {
    id: "o3",
    domain: "operations",
    topic: "Digital Forensics",
    difficulty: "hard",
    question: "When collecting digital evidence, what must be maintained to ensure it is admissible in court?",
    options: [
      "Chain of custody",
      "Data encryption",
      "Network isolation",
      "User authentication"
    ],
    correctAnswer: 0,
    explanation: "Chain of custody documents who handled the evidence, when, and what was done with it, ensuring its integrity and admissibility in legal proceedings.",
    tags: ["forensics", "evidence", "legal"],
  },
  // Governance domain
  {
    id: "g1",
    domain: "governance",
    topic: "Risk Management",
    difficulty: "easy",
    question: "What risk response strategy involves transferring the financial impact of a risk to a third party?",
    options: ["Risk avoidance", "Risk mitigation", "Risk transference", "Risk acceptance"],
    correctAnswer: 2,
    explanation: "Risk transference shifts the financial impact to a third party, commonly through insurance policies or contractual agreements.",
    tags: ["risk", "management", "insurance"],
  },
  {
    id: "g2",
    domain: "governance",
    topic: "Compliance",
    difficulty: "medium",
    question: "Which regulation primarily governs the protection of personal data for EU citizens?",
    options: ["HIPAA", "PCI DSS", "GDPR", "SOX"],
    correctAnswer: 2,
    explanation: "The General Data Protection Regulation (GDPR) is the EU's comprehensive data protection law governing personal data of EU citizens and residents.",
    tags: ["compliance", "gdpr", "privacy"],
  },
  {
    id: "g3",
    domain: "governance",
    topic: "Security Policies",
    difficulty: "medium",
    question: "What type of policy specifies the acceptable ways employees can use company resources?",
    options: ["Privacy policy", "Acceptable Use Policy (AUP)", "Incident Response Policy", "Data Retention Policy"],
    correctAnswer: 1,
    explanation: "An Acceptable Use Policy (AUP) defines the rules and guidelines for how employees may use organizational IT resources and systems.",
    tags: ["policy", "aup", "governance"],
  },
  // General Security Concepts
  {
    id: "gc1",
    domain: "general",
    topic: "CIA Triad",
    difficulty: "easy",
    question: "Which component of the CIA triad ensures that data is not modified by unauthorized users?",
    options: ["Confidentiality", "Integrity", "Availability", "Authentication"],
    correctAnswer: 1,
    explanation: "Integrity ensures that data remains unaltered by unauthorized parties. It's maintained through hashing, digital signatures, and access controls.",
    tags: ["cia-triad", "integrity", "fundamentals"],
  },
  {
    id: "gc2",
    domain: "general",
    topic: "Access Control",
    difficulty: "medium",
    question: "Which access control model uses labels and clearances to determine access?",
    options: ["DAC (Discretionary)", "MAC (Mandatory)", "RBAC (Role-Based)", "ABAC (Attribute-Based)"],
    correctAnswer: 1,
    explanation: "Mandatory Access Control (MAC) uses security labels/classifications and user clearances. The system enforces access decisions, not the data owner.",
    tags: ["access-control", "mac", "clearance"],
  },
  {
    id: "gc3",
    domain: "general",
    topic: "Authentication",
    difficulty: "easy",
    question: "Multi-factor authentication combines at least two of which categories?",
    options: [
      "Username and password",
      "Something you know, something you have, something you are",
      "Encryption and hashing",
      "Firewall and antivirus"
    ],
    correctAnswer: 1,
    explanation: "MFA requires at least two different authentication factors: knowledge (password), possession (token/phone), and inherence (biometrics).",
    tags: ["authentication", "mfa", "identity"],
  },
  {
    id: "gc4",
    domain: "general",
    topic: "Cryptography",
    difficulty: "hard",
    question: "What is the primary advantage of elliptic curve cryptography (ECC) over RSA?",
    options: [
      "ECC uses larger key sizes",
      "ECC provides equivalent security with smaller key sizes",
      "ECC is symmetric encryption",
      "ECC doesn't require key pairs"
    ],
    correctAnswer: 1,
    explanation: "ECC achieves the same level of security as RSA with significantly smaller key sizes (256-bit ECC ≈ 3072-bit RSA), making it more efficient for constrained environments.",
    tags: ["cryptography", "ecc", "asymmetric"],
  },
];
