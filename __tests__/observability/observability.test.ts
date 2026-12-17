// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  mockRegisterOTel,
  mockMetric,
  mockEnd,
  mockSetStatus,
  mockRecordException,
  mockStartActiveSpan,
} = vi.hoisted(() => {
  const end = vi.fn();
  const setStatus = vi.fn();
  const recordException = vi.fn();
  const span = { end, setStatus, recordException };
  const startActiveSpan = vi.fn(
    async (_name: string, _opts: unknown, fn: (s: typeof span) => Promise<unknown>) =>
      fn(span),
  );
  return {
    mockRegisterOTel: vi.fn(),
    mockMetric: vi.fn(),
    mockEnd: end,
    mockSetStatus: setStatus,
    mockRecordException: recordException,
    mockStartActiveSpan: startActiveSpan,
  };
});

vi.mock("@vercel/otel", () => ({
  registerOTel: mockRegisterOTel,
}));

vi.mock("@vercel/functions", () => ({
  metric: mockMetric,
}));

vi.mock("@opentelemetry/api", () => ({
  SpanStatusCode: { ERROR: 2 },
  trace: {
    getTracer: () => ({
      startActiveSpan: mockStartActiveSpan,
    }),
  },
}));

import { register } from "@/instrumentation";
import { measure } from "@/lib/observability";
import { GET } from "@/app/llms.txt/route";

describe("Vercel observability & custom metrics", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("registers OpenTelemetry in instrumentation.ts", () => {
    register();
    expect(mockRegisterOTel).toHaveBeenCalledTimes(1);
    expect(mockRegisterOTel).toHaveBeenCalledWith({
      serviceName: expect.any(String),
    });
  });

  it("ends custom spans cleanly on success and records exceptions on failure", async () => {
    const value = await measure("test.ok", { key: "val" }, async () => 42);
    expect(value).toBe(42);
    expect(mockStartActiveSpan).toHaveBeenCalledWith(
      "test.ok",
      { attributes: { key: "val" } },
      expect.any(Function),
    );
    expect(mockEnd).toHaveBeenCalledTimes(1);
    expect(mockSetStatus).not.toHaveBeenCalled();

    const boom = new Error("boom");
    await expect(
      measure("test.fail", {}, async () => {
        throw boom;
      }),
    ).rejects.toThrow("boom");
    expect(mockRecordException).toHaveBeenCalledWith(boom);
    expect(mockSetStatus).toHaveBeenCalledWith({ code: 2, message: "boom" });
    expect(mockEnd).toHaveBeenCalledTimes(2);
  });

  it("emits metrics and lists all eight platforms from /llms.txt", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    const body = await res.text();
    for (const name of [
      "Claude Code",
      "Codex",
      "Cursor",
      "GitHub Copilot",
      "Google Antigravity",
      "Grok Build",
      "OpenCode",
      "Pi",
    ]) {
      expect(body).toContain(name);
    }

    expect(mockMetric).toHaveBeenCalledWith("llms_txt.requests", 1, {
      outcome: "success",
    });
    expect(mockMetric).toHaveBeenCalledWith(
      "llms_txt.duration_ms",
      expect.any(Number),
      { outcome: "success" },
    );
  });
});
