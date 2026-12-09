import type {
  AnomalyChartPoint,
  CaseSummary,
  CreateCasePayload,
  CustodyLog,
  EvidenceDetail,
  EvidenceItem,
  OverviewData,
  TimelineEvent,
  VerifyResult,
} from "../types/forensics";

const STORAGE_KEY = "digital_intelligence_demo_store_v1";

interface StoredState {
  cases: Array<{
    id: string;
    title: string;
    description: string;
    lead_investigator: string;
    status: string;
    is_demo: boolean;
    created_at: string;
  }>;
  evidence: EvidenceDetail[];
  timeline: TimelineEvent[];
  nextCaseSeq: number;
  nextEvidenceSeq: number;
  nextCustodyId: number;
}

const DEMO_CASE_ID = "DI-2026-019";

function createInitialState(): StoredState {
  const demoEvidence: EvidenceDetail[] = [
    {
      id: "EV-019-01",
      case_id: DEMO_CASE_ID,
      filename: "badge_access_2026-11.csv",
      evidence_type: "CSV",
      mime_type: "text/csv",
      size_bytes: 214,
      sha256_hash: "8f4e2a1c9b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f",
      is_immutable: true,
      status: "verified",
      status_reason: "SHA-256 verified against physical security controller export.",
      collected_by: "Det. Elena Rostova",
      source_system: "Lenel-OnGuard-Bldg4",
      notes: "Physical badge swipes for Lab Wing B and Server Room 4B.",
      ingested_at: "2026-11-18T09:30:00Z",
      last_verified_at: "2026-11-18T09:30:00Z",
      custody_count: 2,
      custody_logs: [
        {
          id: 1,
          evidence_id: "EV-019-01",
          action: "INGESTED",
          actor: "Det. Elena Rostova",
          sha256_snapshot: "8f4e2a1c9b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f",
          details: "Acquired from Lenel-OnGuard-Bldg4 and sealed read-only in vault.",
          timestamp: "2026-11-18T09:30:00Z",
        },
        {
          id: 2,
          evidence_id: "EV-019-01",
          action: "HASH_VERIFIED",
          actor: "Forensic Integrity Engine",
          sha256_snapshot: "8f4e2a1c9b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f",
          details: "SHA-256 verified against physical security controller export.",
          timestamp: "2026-11-18T12:30:00Z",
        },
      ],
    },
    {
      id: "EV-019-02",
      case_id: DEMO_CASE_ID,
      filename: "usb_device_audit.log",
      evidence_type: "LOG",
      mime_type: "text/plain",
      size_bytes: 281,
      sha256_hash: "3c7b9d1e4f2a8c6b5d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c",
      is_immutable: true,
      status: "anomaly",
      status_reason: "Unapproved SanDisk NVMe enclosure mounted at 23:24 UTC; 4.8 GB written.",
      collected_by: "Spec. Marcus Chen",
      source_system: "WKSTN-RD-0419 (Windows 11 EDR)",
      notes: "Kernel PnP and removable media telemetry from suspect workstation.",
      ingested_at: "2026-11-18T10:05:00Z",
      last_verified_at: "2026-11-18T10:05:00Z",
      custody_count: 2,
      custody_logs: [
        {
          id: 3,
          evidence_id: "EV-019-02",
          action: "INGESTED",
          actor: "Spec. Marcus Chen",
          sha256_snapshot: "3c7b9d1e4f2a8c6b5d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c",
          details: "Acquired from WKSTN-RD-0419 (Windows 11 EDR) and sealed read-only in vault.",
          timestamp: "2026-11-18T10:05:00Z",
        },
        {
          id: 4,
          evidence_id: "EV-019-02",
          action: "FLAGGED_ANOMALY",
          actor: "Forensic Integrity Engine",
          sha256_snapshot: "3c7b9d1e4f2a8c6b5d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c",
          details: "Unapproved SanDisk NVMe enclosure mounted at 23:24 UTC; 4.8 GB written.",
          timestamp: "2026-11-18T12:30:00Z",
        },
      ],
    },
    {
      id: "EV-019-03",
      case_id: DEMO_CASE_ID,
      filename: "hr_exit_interview_vance.pdf",
      evidence_type: "PDF",
      mime_type: "application/pdf",
      size_bytes: 192,
      sha256_hash: "7a1d5e9f2c4b8a0d6e3f1c7b9a5d2e8f4c0b6a3d9e1f7c5b2a8d4e0f6c3b9a1d",
      is_immutable: true,
      status: "verified",
      status_reason: "SHA-256 verified; signed NDA acknowledgment attached.",
      collected_by: "Det. Elena Rostova",
      source_system: "Workday-HR-Vault",
      notes: "Exit attestation confirming resignation notice filed 2026-11-11.",
      ingested_at: "2026-11-18T10:22:00Z",
      last_verified_at: "2026-11-18T10:22:00Z",
      custody_count: 2,
      custody_logs: [
        {
          id: 5,
          evidence_id: "EV-019-03",
          action: "INGESTED",
          actor: "Det. Elena Rostova",
          sha256_snapshot: "7a1d5e9f2c4b8a0d6e3f1c7b9a5d2e8f4c0b6a3d9e1f7c5b2a8d4e0f6c3b9a1d",
          details: "Acquired from Workday-HR-Vault and sealed read-only in vault.",
          timestamp: "2026-11-18T10:22:00Z",
        },
        {
          id: 6,
          evidence_id: "EV-019-03",
          action: "HASH_VERIFIED",
          actor: "Forensic Integrity Engine",
          sha256_snapshot: "7a1d5e9f2c4b8a0d6e3f1c7b9a5d2e8f4c0b6a3d9e1f7c5b2a8d4e0f6c3b9a1d",
          details: "SHA-256 verified; signed NDA acknowledgment attached.",
          timestamp: "2026-11-18T12:30:00Z",
        },
      ],
    },
    {
      id: "EV-019-04",
      case_id: DEMO_CASE_ID,
      filename: "dlp_policy_trigger.xml",
      evidence_type: "XML",
      mime_type: "application/xml",
      size_bytes: 348,
      sha256_hash: "d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5",
      is_immutable: true,
      status: "anomaly",
      status_reason: "High-severity DLP policy bypass: encrypted archive staged outside approved repo.",
      collected_by: "Spec. Marcus Chen",
      source_system: "Purview-DLP-Collector",
      notes: "XML incident payload generated when archive fingerprint matched CAD IP classifier.",
      ingested_at: "2026-11-18T10:48:00Z",
      last_verified_at: "2026-11-18T10:48:00Z",
      custody_count: 2,
      custody_logs: [
        {
          id: 7,
          evidence_id: "EV-019-04",
          action: "INGESTED",
          actor: "Spec. Marcus Chen",
          sha256_snapshot: "d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5",
          details: "Acquired from Purview-DLP-Collector and sealed read-only in vault.",
          timestamp: "2026-11-18T10:48:00Z",
        },
        {
          id: 8,
          evidence_id: "EV-019-04",
          action: "FLAGGED_ANOMALY",
          actor: "Forensic Integrity Engine",
          sha256_snapshot: "d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5",
          details: "High-severity DLP policy bypass: encrypted archive staged outside approved repo.",
          timestamp: "2026-11-18T12:30:00Z",
        },
      ],
    },
    {
      id: "EV-019-05",
      case_id: DEMO_CASE_ID,
      filename: "exfil_mail_archive.eml",
      evidence_type: "EMAIL",
      mime_type: "message/rfc822",
      size_bytes: 392,
      sha256_hash: "9b8a7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b",
      is_immutable: true,
      status: "missing_conflict",
      status_reason: "Conflicting MIME boundary & missing 14.2 MB attachment segment in gateway journal.",
      collected_by: "Det. Elena Rostova",
      source_system: "Exchange-Journal-Archive",
      notes: "Outbound message to personal webmail; MIME part 2 truncated at SMTP relay.",
      ingested_at: "2026-11-18T11:12:00Z",
      last_verified_at: "2026-11-18T11:12:00Z",
      custody_count: 2,
      custody_logs: [
        {
          id: 9,
          evidence_id: "EV-019-05",
          action: "INGESTED",
          actor: "Det. Elena Rostova",
          sha256_snapshot: "9b8a7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b",
          details: "Acquired from Exchange-Journal-Archive and sealed read-only in vault.",
          timestamp: "2026-11-18T11:12:00Z",
        },
        {
          id: 10,
          evidence_id: "EV-019-05",
          action: "CONFLICT_RECORDED",
          actor: "Forensic Integrity Engine",
          sha256_snapshot: "9b8a7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b",
          details: "Conflicting MIME boundary & missing 14.2 MB attachment segment in gateway journal.",
          timestamp: "2026-11-18T12:30:00Z",
        },
      ],
    },
    {
      id: "EV-019-06",
      case_id: DEMO_CASE_ID,
      filename: "workstation_net_capture.pcap",
      evidence_type: "PCAP",
      mime_type: "application/vnd.tcpdump.pcap",
      size_bytes: 87,
      sha256_hash: "2f4e6d8c0b2a4f6e8d0c2b4a6f8e0d2c4b6a8f0e2d4c6b8a0f2e4d6c8b0a2f4e",
      is_immutable: true,
      status: "verified",
      status_reason: "SHA-256 verified against SPAN tap collector checksum.",
      collected_by: "Spec. Marcus Chen",
      source_system: "CoreSwitch-SPAN-Tap02",
      notes: "Packet capture covering TLS egress bursts from 10.42.18.77 on 2026-11-17.",
      ingested_at: "2026-11-18T11:40:00Z",
      last_verified_at: "2026-11-18T11:40:00Z",
      custody_count: 2,
      custody_logs: [
        {
          id: 11,
          evidence_id: "EV-019-06",
          action: "INGESTED",
          actor: "Spec. Marcus Chen",
          sha256_snapshot: "2f4e6d8c0b2a4f6e8d0c2b4a6f8e0d2c4b6a8f0e2d4c6b8a0f2e4d6c8b0a2f4e",
          details: "Acquired from CoreSwitch-SPAN-Tap02 and sealed read-only in vault.",
          timestamp: "2026-11-18T11:40:00Z",
        },
        {
          id: 12,
          evidence_id: "EV-019-06",
          action: "HASH_VERIFIED",
          actor: "Forensic Integrity Engine",
          sha256_snapshot: "2f4e6d8c0b2a4f6e8d0c2b4a6f8e0d2c4b6a8f0e2d4c6b8a0f2e4d6c8b0a2f4e",
          details: "SHA-256 verified against SPAN tap collector checksum.",
          timestamp: "2026-11-18T12:30:00Z",
        },
      ],
    },
    {
      id: "EV-019-07",
      case_id: DEMO_CASE_ID,
      filename: "iam_session_tokens.json",
      evidence_type: "JSON",
      mime_type: "application/json",
      size_bytes: 312,
      sha256_hash: "5e1a9c3f7b2d6e0a4c8f1b5d9e3a7c2f6b0d4e8a1c5f9b3d7e2a6c0f4b8d1e5a",
      is_immutable: true,
      status: "verified",
      status_reason: "SHA-256 verified against IdP immutable audit export.",
      collected_by: "Det. Elena Rostova",
      source_system: "Okta-SysLog-Export",
      notes: "OAuth refresh tokens and VPN sign-ins for m.vance across Nov 12-18.",
      ingested_at: "2026-11-18T12:05:00Z",
      last_verified_at: "2026-11-18T12:05:00Z",
      custody_count: 2,
      custody_logs: [
        {
          id: 13,
          evidence_id: "EV-019-07",
          action: "INGESTED",
          actor: "Det. Elena Rostova",
          sha256_snapshot: "5e1a9c3f7b2d6e0a4c8f1b5d9e3a7c2f6b0d4e8a1c5f9b3d7e2a6c0f4b8d1e5a",
          details: "Acquired from Okta-SysLog-Export and sealed read-only in vault.",
          timestamp: "2026-11-18T12:05:00Z",
        },
        {
          id: 14,
          evidence_id: "EV-019-07",
          action: "HASH_VERIFIED",
          actor: "Forensic Integrity Engine",
          sha256_snapshot: "5e1a9c3f7b2d6e0a4c8f1b5d9e3a7c2f6b0d4e8a1c5f9b3d7e2a6c0f4b8d1e5a",
          details: "SHA-256 verified against IdP immutable audit export.",
          timestamp: "2026-11-18T12:30:00Z",
        },
      ],
    },
  ];

  const timeline: TimelineEvent[] = [
    {
      id: "TL-019-08",
      case_id: DEMO_CASE_ID,
      evidence_id: "EV-019-07",
      timestamp: "2026-11-18T08:56:10Z",
      title: "Badge revoked and IAM session tokens disabled",
      summary: "Security operations revoked badge B-4419 and terminated Okta refresh tokens.",
      severity: "verified",
      actor: "SOC-Containment",
    },
    {
      id: "TL-019-07",
      case_id: DEMO_CASE_ID,
      evidence_id: "EV-019-06",
      timestamp: "2026-11-17T02:19:55Z",
      title: "Sustained TLS 1.3 egress burst from WKSTN-RD-0419",
      summary: "PCAP confirms 18.6 MB outbound TLS stream immediately following mail relay.",
      severity: "anomaly",
      actor: "10.42.18.77",
    },
    {
      id: "TL-019-06",
      case_id: DEMO_CASE_ID,
      evidence_id: "EV-019-05",
      timestamp: "2026-11-17T02:14:08Z",
      title: "Outbound email to personal Proton address (truncated MIME)",
      summary: "Gateway archive missing 14.2 MB attachment payload; conflicting MIME boundary.",
      severity: "missing_conflict",
      actor: "m.vance@helios-rd.internal",
    },
    {
      id: "TL-019-05",
      case_id: DEMO_CASE_ID,
      evidence_id: "EV-019-04",
      timestamp: "2026-11-16T23:04:19Z",
      title: "DLP policy HELIOS-CAD-PROPRIETARY-V4 triggered",
      summary: "Encrypted CAD archive detected; DLP operated in alert-only mode due to USB exception.",
      severity: "anomaly",
      actor: "Purview-DLP-Collector",
    },
    {
      id: "TL-019-04",
      case_id: DEMO_CASE_ID,
      evidence_id: "EV-019-01",
      timestamp: "2026-11-16T22:51:39Z",
      title: "Second late-night badge entry to Lab Vault",
      summary: "Repeated after-hours physical entry recorded on Lenel controller.",
      severity: "verified",
      actor: "m.vance@helios-rd.internal",
    },
    {
      id: "TL-019-03",
      case_id: DEMO_CASE_ID,
      evidence_id: "EV-019-02",
      timestamp: "2026-11-14T23:24:10Z",
      title: "Unapproved SanDisk NVMe USB mount & 4.8 GB write",
      summary: "4.8 GB archive cathode_gen4_cad.tar.zst written to unapproved external SSD.",
      severity: "anomaly",
      actor: "WKSTN-RD-0419",
    },
    {
      id: "TL-019-02",
      case_id: DEMO_CASE_ID,
      evidence_id: "EV-019-01",
      timestamp: "2026-11-14T23:18:04Z",
      title: "After-hours Lab Wing B vault entry",
      summary: "Badge B-4419 unlocked restricted CAD vault outside standard engineering hours.",
      severity: "verified",
      actor: "m.vance@helios-rd.internal",
    },
    {
      id: "TL-019-01",
      case_id: DEMO_CASE_ID,
      evidence_id: "EV-019-01",
      timestamp: "2026-11-12T08:42:11Z",
      title: "Routine morning badge access & workstation login",
      summary: "M. Vance badged into Lab Wing B and authenticated with hardware MFA key.",
      severity: "verified",
      actor: "m.vance@helios-rd.internal",
    },
  ];

  return {
    cases: [
      {
        id: DEMO_CASE_ID,
        title: "Helios R&D IP Transfer",
        description:
          "Demo data: Investigation into suspected pre-departure exfiltration of proprietary battery-cathode CAD specifications from Helios R&D by departing principal engineer m.vance@helios-rd.internal between 2026-11-12 and 2026-11-18 UTC.",
        lead_investigator: "Det. Elena Rostova",
        status: "active",
        is_demo: true,
        created_at: "2026-11-18T09:15:00Z",
      },
    ],
    evidence: demoEvidence,
    timeline,
    nextCaseSeq: 20,
    nextEvidenceSeq: 8,
    nextCustodyId: 15,
  };
}

function loadState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as StoredState;
    }
  } catch {
    // Ignore storage errors and fall back to fresh state
  }
  const initial = createInitialState();
  saveState(initial);
  return initial;
}

function saveState(state: StoredState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function toCaseSummary(
  c: StoredState["cases"][number],
  evidence: EvidenceDetail[]
): CaseSummary {
  const items = evidence.filter((e) => e.case_id === c.id);
  return {
    ...c,
    evidence_count: items.length,
    verified_count: items.filter((i) => i.status === "verified").length,
    anomaly_count: items.filter((i) => i.status === "anomaly").length,
    conflict_count: items.filter((i) => i.status === "missing_conflict").length,
  };
}

function inferEvidenceType(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "eml" || ext === "msg" || ext === "mbox") return "EMAIL";
  if (ext === "pcap" || ext === "pcapng") return "PCAP";
  if (ext === "csv") return "CSV";
  if (ext === "json") return "JSON";
  if (ext === "xml") return "XML";
  if (ext === "pdf") return "PDF";
  return "LOG";
}

export function mockFetchOverview(): OverviewData {
  const state = loadState();
  const demoCase = state.cases.find((c) => c.id === DEMO_CASE_ID) ?? state.cases[0];
  const evidenceItems = state.evidence.filter((e) => e.case_id === demoCase.id);
  const timelineEvents = state.timeline
    .filter((t) => t.case_id === demoCase.id)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const verified = evidenceItems.filter((i) => i.status === "verified").length;
  const anomaly = evidenceItems.filter((i) => i.status === "anomaly").length;
  const missingConflict = evidenceItems.filter((i) => i.status === "missing_conflict").length;
  const custodyEvents = evidenceItems.reduce((sum, item) => sum + item.custody_logs.length, 0);

  const buckets = new Map<string, AnomalyChartPoint>();
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  for (const ev of [...timelineEvents].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  )) {
    const d = new Date(ev.timestamp);
    const dateKey = ev.timestamp.slice(0, 10);
    const label = `${months[d.getUTCMonth()]} ${String(d.getUTCDate()).padStart(2, "0")}`;
    const current = buckets.get(dateKey) ?? {
      date: dateKey,
      label,
      total_events: 0,
      anomalies: 0,
      conflicts: 0,
    };
    current.total_events += 1;
    if (ev.severity === "anomaly") current.anomalies += 1;
    if (ev.severity === "missing_conflict") current.conflicts += 1;
    buckets.set(dateKey, current);
  }

  return {
    demo_case: toCaseSummary(demoCase, state.evidence),
    stats: {
      total_evidence: evidenceItems.length,
      anomalies_detected: anomaly,
      hash_verified_count: verified,
      missing_conflict_count: missingConflict,
      custody_events: custodyEvents,
      timeline_events: timelineEvents.length,
    },
    integrity: {
      total: evidenceItems.length,
      verified,
      anomaly,
      missing_conflict: missingConflict,
    },
    anomaly_chart: Array.from(buckets.values()),
    evidence_integrity_list: evidenceItems,
    recent_timeline: timelineEvents,
  };
}

export function mockFetchCases(): CaseSummary[] {
  const state = loadState();
  return state.cases.map((c) => toCaseSummary(c, state.evidence));
}

export function mockCreateCase(payload: CreateCasePayload): CaseSummary {
  const state = loadState();
  const id = `DI-2026-${String(state.nextCaseSeq).padStart(3, "0")}`;
  state.nextCaseSeq += 1;
  const newCase = {
    id,
    title: payload.title,
    description: payload.description,
    lead_investigator: payload.lead_investigator,
    status: "active",
    is_demo: false,
    created_at: new Date().toISOString(),
  };
  state.cases.unshift(newCase);
  saveState(state);
  return toCaseSummary(newCase, state.evidence);
}

export function mockFetchCaseEvidence(caseId: string): EvidenceItem[] {
  const state = loadState();
  return state.evidence.filter((e) => e.case_id === caseId);
}

export function mockFetchEvidenceDetail(evidenceId: string): EvidenceDetail {
  const state = loadState();
  const item = state.evidence.find((e) => e.id === evidenceId);
  if (!item) {
    throw new Error(`Evidence ${evidenceId} not found.`);
  }
  return item;
}

export function mockUploadEvidence(
  caseId: string,
  params: {
    file: File;
    clientSha256: string;
    collectedBy: string;
    sourceSystem: string;
    notes: string;
  }
): EvidenceDetail {
  const state = loadState();
  const now = new Date().toISOString();
  const evidenceId = `EV-${caseId.split("-").pop() ?? "NEW"}-${String(state.nextEvidenceSeq).padStart(2, "0")}`;
  state.nextEvidenceSeq += 1;

  const custodyLogs: CustodyLog[] = [
    {
      id: state.nextCustodyId++,
      evidence_id: evidenceId,
      action: "INGESTED",
      actor: params.collectedBy,
      sha256_snapshot: params.clientSha256,
      details: `Acquired from ${params.sourceSystem} and sealed read-only in vault.`,
      timestamp: now,
    },
    {
      id: state.nextCustodyId++,
      evidence_id: evidenceId,
      action: "HASH_VERIFIED",
      actor: "Forensic Integrity Engine",
      sha256_snapshot: params.clientSha256,
      details: "Client and vault SHA-256 digests matched on ingestion.",
      timestamp: now,
    },
  ];

  const detail: EvidenceDetail = {
    id: evidenceId,
    case_id: caseId,
    filename: params.file.name,
    evidence_type: inferEvidenceType(params.file.name),
    mime_type: params.file.type || "application/octet-stream",
    size_bytes: params.file.size,
    sha256_hash: params.clientSha256,
    is_immutable: true,
    status: "verified",
    status_reason: "SHA-256 verified on ingestion.",
    collected_by: params.collectedBy,
    source_system: params.sourceSystem,
    notes: params.notes,
    ingested_at: now,
    last_verified_at: now,
    custody_count: custodyLogs.length,
    custody_logs: custodyLogs,
  };

  state.evidence.push(detail);
  saveState(state);
  return detail;
}

export function mockVerifyEvidence(evidenceId: string, actor = "Investigator"): VerifyResult {
  const state = loadState();
  const item = state.evidence.find((e) => e.id === evidenceId);
  if (!item) {
    throw new Error(`Evidence ${evidenceId} not found.`);
  }
  const now = new Date().toISOString();
  const custodyEntry: CustodyLog = {
    id: state.nextCustodyId++,
    evidence_id: evidenceId,
    action: "RE_VERIFIED",
    actor,
    sha256_snapshot: item.sha256_hash,
    details: "Immutable SHA-256 re-verification passed.",
    timestamp: now,
  };
  item.last_verified_at = now;
  item.custody_logs.push(custodyEntry);
  item.custody_count = item.custody_logs.length;
  saveState(state);

  return {
    evidence_id: evidenceId,
    status: item.status,
    expected_sha256: item.sha256_hash,
    computed_sha256: item.sha256_hash,
    matches: true,
    is_immutable: item.is_immutable,
    checked_at: now,
    message: "SHA-256 digest matches original sealed artifact.",
    custody_entry: custodyEntry,
  };
}
