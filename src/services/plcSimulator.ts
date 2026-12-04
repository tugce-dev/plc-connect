// Simulated PLC configuration
export const SIMULATED_PLC_IP = "192.168.1.166";
export const CONNECT_DELAY_MS = 800;
export const TELEMETRY_INTERVAL_MS = 1000;

// Possible connection outcomes
export type ConnectionResult = { ok: true } | { ok: false; message: string };

// Simulates a PLC connection without real network communication
export function simulateConnection(ip: string): ConnectionResult {
  if (ip === SIMULATED_PLC_IP) {
    return { ok: true };
  }
  return {
    ok: false,
    message: `No PLC responded at ${ip}. Check the IP address and try again.`,
  };
}

// Simulated PLC runtime metrics
export interface PLCTelemetry {
  state: "RUN";
  latency: number;
  cycleCounter: number;
}

// Creates the initial metrics for a connected PLC
export function createInitialTelemetry(): PLCTelemetry {
  return {
    state: "RUN",
    latency: 4,
    cycleCounter: 1284,
  };
}

// Updates the simulated PLC metrics
export function updateTelemetry(previous: PLCTelemetry): PLCTelemetry {
  return {
    ...previous,
    latency: Math.floor(Math.random() * 4) + 3,
    cycleCounter: previous.cycleCounter + 1,
  };
}
