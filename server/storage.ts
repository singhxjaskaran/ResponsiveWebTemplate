import { reports, evidence, type Report, type InsertReport, type Evidence, type InsertEvidence, users, type User, type InsertUser } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getReport(id: number): Promise<Report | undefined>;
  createReport(report: InsertReport): Promise<Report>;
  updateReport(id: number, report: Partial<InsertReport>): Promise<Report>;
  
  getEvidenceByClause(clauseId: string): Promise<Evidence[]>;
  createEvidence(evidence: InsertEvidence): Promise<Evidence>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private reports: Map<number, Report>;
  private evidenceList: Map<string, Evidence[]>;
  private currentUserId: number;
  private currentReportId: number;
  private currentEvidenceId: number;

  constructor() {
    this.users = new Map();
    this.reports = new Map();
    this.evidenceList = new Map();
    this.currentUserId = 1;
    this.currentReportId = 1;
    this.currentEvidenceId = 1;
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create sample report
    const sampleReport: Report = {
      id: 1,
      title: "Cloud Security Assessment Report",
      date: "December 2024",
      executiveNarrative: {
        mandateContext: "Following the directive from the Board of Directors, we conducted a comprehensive cloud security assessment across all production environments. This assessment aligns with regulatory requirements including CERT-In guidelines and MeitY data center specifications.",
        discoveredPosture: "Our analysis reveals a mixed security posture with strong foundations in cloud governance (Level 3) but significant gaps in DevSecOps integration (Level 2). Critical vulnerabilities identified in 23% of deployed workloads require immediate attention.",
        leadershipImplications: "Immediate action required on 10 quick wins that can reduce critical risk exposure by 42%. Projected audit penalty exposure of ₹1.2 Cr can be mitigated through strategic security investments totaling ₹45 L over 6 months."
      },
      pillarScores: [
        { name: "Cloud Compliance & Governance", score: 3 },
        { name: "DevSecOps & SDLC", score: 2 },
        { name: "Cloud-Native App Security", score: 3 },
        { name: "Infra Security & SecOps", score: 2 }
      ],
      controlStatus: [
        { name: "Identify Controls Status", percentage: 0 },
        { name: "Protect Controls Status", percentage: 19.2 },
        { name: "Detect Controls Status", percentage: 38.5 },
        { name: "Respond Controls Status", percentage: 57.7 },
        { name: "Recover Controls Status", percentage: 76.9 }
      ],
      clauses: [
        { clauseId: "MeitY-DC", label: "Tier III Indian DC", status: "implemented", evidence: "aws-asset-123.pdf" },
        { clauseId: "CERT-IN", label: "CERT-In VAPT audit", status: "partial", evidence: "zap-scan-456.html" },
        { clauseId: "Privacy", label: "Opt-out consent", status: "missing", evidence: null },
        { clauseId: "Encrypt", label: "Data Encryption", status: "implemented", evidence: "encryption-config.json" },
        { clauseId: "MFA", label: "Multi-Factor Auth", status: "partial", evidence: "mfa-config.yaml" },
        { clauseId: "Backup", label: "Backup & Recovery", status: "missing", evidence: null },
        { clauseId: "IAM", label: "Identity Management", status: "implemented", evidence: "iam-policies.json" },
        { clauseId: "Monitor", label: "Security Monitoring", status: "partial", evidence: "cloudwatch-logs.json" },
        { clauseId: "Incident", label: "Incident Response", status: "missing", evidence: null },
        { clauseId: "Patch", label: "Patch Management", status: "implemented", evidence: "patch-report.pdf" },
        { clauseId: "Network", label: "Network Security", status: "partial", evidence: "vpc-config.json" },
        { clauseId: "Audit", label: "Audit Logging", status: "implemented", evidence: "audit-trail.json" },
        { clauseId: "Compliance", label: "Compliance Check", status: "missing", evidence: null },
        { clauseId: "RBAC", label: "Role-Based Access", status: "implemented", evidence: "rbac-config.yaml" },
        { clauseId: "Crypto", label: "Cryptographic Keys", status: "partial", evidence: "key-management.json" },
        { clauseId: "SIEM", label: "Security Analytics", status: "missing", evidence: null },
        { clauseId: "Vuln", label: "Vulnerability Scan", status: "implemented", evidence: "vuln-report.pdf" },
        { clauseId: "DLP", label: "Data Loss Prevention", status: "partial", evidence: "dlp-config.json" }
      ],
      quickWins: [
        { id: 1, action: "Enable GuardDuty org-wide", effort: "2 days", owner: "Cloud Ops", value: "↓ 8% critical-risk exposure" },
        { id: 2, action: "Implement mandatory MFA for admin accounts", effort: "1 day", owner: "Security Team", value: "↓ 12% privilege escalation risk" },
        { id: 3, action: "Enable CloudTrail across all regions", effort: "4 hours", owner: "DevOps", value: "↑ 100% audit trail coverage" },
        { id: 4, action: "Configure Security Hub centralized dashboard", effort: "1 day", owner: "Security Team", value: "↓ 35% MTTR for incidents" },
        { id: 5, action: "Implement automated vulnerability scanning", effort: "3 days", owner: "DevSecOps", value: "↓ 60% unpatched vulnerabilities" }
      ],
      riskCost: {
        auditPenalty: "₹ 1.2 Cr",
        breachExposure: "₹ 4.8 Cr",
        costOptimisation: "₹ 32 L/yr"
      },
      methodology: {
        scanners: ["OWASP ZAP v2.14.0", "kics v1.8", "Trivy v0.47.0"],
        scripts: ["evidence-pull.sh", "checksum.py"],
        checksumList: ["sha256:a1b2c3d4e5f6789012345678901234567890abcdef", "sha256:f6e5d4c3b2a1098765432109876543210987fedcba"]
      }
    };
    
    this.reports.set(1, sampleReport);
    
    // Create sample evidence
    const sampleEvidence: Evidence[] = [
      {
        id: 1,
        clauseId: "MeitY-DC-TierIII",
        fileName: "aws-asset-123.pdf",
        s3Key: "evidence/aws-asset-123.pdf",
        fileType: "application/pdf",
        lastModified: "2024-12-01"
      },
      {
        id: 2,
        clauseId: "CERT-IN-VAPT",
        fileName: "zap-scan-456.html",
        s3Key: "evidence/zap-scan-456.html",
        fileType: "text/html",
        lastModified: "2024-12-01"
      }
    ];
    
    this.evidenceList.set("MeitY-DC-TierIII", [sampleEvidence[0]]);
    this.evidenceList.set("CERT-IN-VAPT", [sampleEvidence[1]]);
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getReport(id: number): Promise<Report | undefined> {
    return this.reports.get(id);
  }

  async createReport(insertReport: InsertReport): Promise<Report> {
    const id = this.currentReportId++;
    const report: Report = { ...insertReport, id };
    this.reports.set(id, report);
    return report;
  }

  async updateReport(id: number, updateData: Partial<InsertReport>): Promise<Report> {
    const existingReport = this.reports.get(id);
    if (!existingReport) {
      throw new Error(`Report with id ${id} not found`);
    }
    
    const updatedReport = { ...existingReport, ...updateData };
    this.reports.set(id, updatedReport);
    return updatedReport;
  }

  async getEvidenceByClause(clauseId: string): Promise<Evidence[]> {
    return this.evidenceList.get(clauseId) || [];
  }

  async createEvidence(insertEvidence: InsertEvidence): Promise<Evidence> {
    const id = this.currentEvidenceId++;
    const evidence: Evidence = { ...insertEvidence, id };
    
    const existingEvidence = this.evidenceList.get(insertEvidence.clauseId) || [];
    existingEvidence.push(evidence);
    this.evidenceList.set(insertEvidence.clauseId, existingEvidence);
    
    return evidence;
  }
}

export const storage = new MemStorage();
