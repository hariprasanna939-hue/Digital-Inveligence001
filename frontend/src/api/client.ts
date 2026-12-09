/// <reference types="vite/client" />
import type {
  CaseSummary,
  CreateCasePayload,
  EvidenceDetail,
  EvidenceItem,
  OverviewData,
  VerifyResult,
} from "../types/forensics";

import {
  mockCreateCase,
  mockFetchCaseEvidence,
  mockFetchCases,
  mockFetchEvidenceDetail,
  mockFetchOverview,
  mockUploadEvidence,
  mockVerifyEvidence,
} from "./mockBackend";

const API_BASE = import.meta.env.VITE_API_BASE || "/api";

async function withFallback<T>(
  request: () => Promise<Response>,
  fallback: () => T
): Promise<T> {
  try {
    const res = await request();
    const contentType = res.headers.get("content-type") ?? "";
    const isBackendMissing =
      res.status === 404 ||
      res.status === 405 ||
      res.status === 502 ||
      res.status === 503 ||
      (res.ok && !contentType.includes("application/json"));
    if (isBackendMissing) {
      return fallback();
    }
    return await handleResponse<T>(res);
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    return fallback();
  }
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const body = (await res.json()) as { detail?: string };
      if (body.detail) {
        detail = body.detail;
      }
    } catch {
      // Fallback to status text when non-JSON error returned
    }
    throw new ApiError(detail, res.status);
  }
  return (await res.json()) as T;
}

export async function fetchOverview(): Promise<OverviewData> {
  return withFallback(
    () => fetch(`${API_BASE}/overview`),
    () => mockFetchOverview()
  );
}

export async function fetchCases(): Promise<CaseSummary[]> {
  return withFallback(
    () => fetch(`${API_BASE}/cases`),
    () => mockFetchCases()
  );
}

export async function createCase(payload: CreateCasePayload): Promise<CaseSummary> {
  return withFallback(
    () =>
      fetch(`${API_BASE}/cases`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
    () => mockCreateCase(payload)
  );
}

export async function fetchCaseEvidence(caseId: string): Promise<EvidenceItem[]> {
  return withFallback(
    () => fetch(`${API_BASE}/cases/${encodeURIComponent(caseId)}/evidence`),
    () => mockFetchCaseEvidence(caseId)
  );
}

export async function fetchEvidenceDetail(evidenceId: string): Promise<EvidenceDetail> {
  return withFallback(
    () => fetch(`${API_BASE}/evidence/${encodeURIComponent(evidenceId)}`),
    () => mockFetchEvidenceDetail(evidenceId)
  );
}

export async function uploadEvidence(
  caseId: string,
  params: {
    file: File;
    clientSha256: string;
    collectedBy: string;
    sourceSystem: string;
    notes: string;
  }
): Promise<EvidenceDetail> {
  const form = new FormData();
  form.append("file", params.file);
  form.append("client_sha256", params.clientSha256);
  form.append("collected_by", params.collectedBy);
  form.append("source_system", params.sourceSystem);
  form.append("notes", params.notes);

  return withFallback(
    () =>
      fetch(`${API_BASE}/cases/${encodeURIComponent(caseId)}/evidence`, {
        method: "POST",
        body: form,
      }),
    () => mockUploadEvidence(caseId, params)
  );
}

export async function verifyEvidence(
  evidenceId: string,
  actor = "Investigator"
): Promise<VerifyResult> {
  return withFallback(
    () =>
      fetch(
        `${API_BASE}/evidence/${encodeURIComponent(evidenceId)}/verify?actor=${encodeURIComponent(
          actor
        )}`,
        { method: "POST" }
      ),
    () => mockVerifyEvidence(evidenceId, actor)
  );
}

export async function computeFileSha256(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  const bytes = Array.from(new Uint8Array(digest));
  return bytes.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function formatUtcTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().replace("T", " ").slice(0, 19) + " UTC";
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
