import { describe, it, expect } from "vitest";
import {
  simulateConnection,
  createInitialTelemetry,
  updateTelemetry,
  SIMULATED_PLC_IP,
} from "./plcSimulator";

describe("PLC connection simulation", () => {
  it("connects to the simulated PLC IP address", () => {
    expect(simulateConnection(SIMULATED_PLC_IP)).toEqual({
      ok: true,
    });
  });

  it("rejects an unknown PLC IP address", () => {
    expect(simulateConnection("192.168.1.20")).toEqual({
      ok: false,
      message:
        "No PLC responded at 192.168.1.20. Check the IP address and try again.",
    });
  });
});

describe("PLC telemetry", () => {
  it("creates the correct initial telemetry", () => {
    expect(createInitialTelemetry()).toEqual({
      state: "RUN",
      latency: 4,
      cycleCounter: 1284,
    });
  });

  it("increments the cycle counter by one", () => {
    const previous = createInitialTelemetry();
    const updated = updateTelemetry(previous);

    expect(updated.cycleCounter).toBe(previous.cycleCounter + 1);
  });

  it("keeps latency within the simulated range", () => {
    const updated = updateTelemetry(createInitialTelemetry());

    expect(updated.latency).toBeGreaterThanOrEqual(3);
    expect(updated.latency).toBeLessThanOrEqual(6);
  });

  it("does not mutate the previous telemetry", () => {
    const previous = createInitialTelemetry();
    const updated = updateTelemetry(previous);

    expect(previous.cycleCounter).toBe(1284);
    expect(updated).not.toBe(previous);
  });
});
