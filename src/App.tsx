import { isValidIPv4 } from "./utils/ipv4";
import {
  simulateConnection,
  SIMULATED_PLC_IP,
  CONNECT_DELAY_MS,
  TELEMETRY_INTERVAL_MS,
  createInitialTelemetry,
  updateTelemetry,
  type PLCTelemetry,
} from "./services/plcSimulator";
import { useState, useEffect, useRef } from "react";
import "./App.css";

type ConnectionStatus = "idle" | "connecting" | "online" | "error";

function App() {
  const [ipAddress, setIpAddress] = useState<string>("");
  const [status, setStatus] = useState<ConnectionStatus>("idle");
  const [message, setMessage] = useState<string>("");
  const [telemetry, setTelemetry] = useState<PLCTelemetry | null>(null);
  const connectionTimer = useRef<number | null>(null);

  // Updates PLC metrics while connected
  useEffect(() => {
    if (status !== "online") {
      return;
    }

    const intervalId = window.setInterval(() => {
      setTelemetry((previous) =>
        previous !== null ? updateTelemetry(previous) : null,
      );
    }, TELEMETRY_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [status]);

  // Clears the connection timer when the component unmounts
  useEffect(() => {
    return () => {
      if (connectionTimer.current !== null) {
        window.clearTimeout(connectionTimer.current);
      }
    };
  }, []);

  // Handles the connection request
  function handleConnect() {
    const ip = ipAddress.trim();

    if (!isValidIPv4(ip)) {
      setStatus("error");
      setMessage("Please enter a valid IPv4 address.");
      return;
    }

    setStatus("connecting");
    setMessage("Connecting...");

    connectionTimer.current = window.setTimeout(() => {
      connectionTimer.current = null;

      const result = simulateConnection(ip);

      if (result.ok) {
        setStatus("online");
        setMessage(`PLC online · ${ip}`);
        setTelemetry(createInitialTelemetry());
      } else {
        setStatus("error");
        setMessage(result.message);
      }
    }, CONNECT_DELAY_MS);
  }
  // Resets the connection state
  function handleDisconnect() {
    setStatus("idle");
    setMessage("");
    setTelemetry(null);
  }
  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <svg className="brand__mark" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M7 8h10M7 12h6M7 16h6" />
            <circle cx="17" cy="16" r="2" />
          </svg>

          <div>
            <h1 className="brand__name">PLC Connect</h1>
            <p className="brand__subtitle">Industrial Connectivity Monitor</p>
          </div>
        </div>

        <span className="mode-badge">Simulation mode</span>
      </header>

      <main className="app-main">
        <section className="panel">
          <div className="panel__header">
            <h2 className="panel__title">Device connection</h2>
            <span className="tag">IPv4</span>
          </div>

          <div className="connection-form">
            <label className="field-label" htmlFor="ipAddress">
              PLC IP address
            </label>

            <div className="connection-form__row">
              <input
                className="ip-input"
                id="ipAddress"
                type="text"
                placeholder={SIMULATED_PLC_IP}
                value={ipAddress}
                readOnly={status === "connecting" || status === "online"}
                onChange={(event) => setIpAddress(event.target.value)}
              />

              <button
                className={`button ${
                  status === "online" ? "button--secondary" : "button--primary"
                }`}
                onClick={status === "online" ? handleDisconnect : handleConnect}
                disabled={status === "connecting"}
                aria-disabled={status === "connecting"}
              >
                {status === "connecting" && (
                  <span className="spinner" aria-hidden="true" />
                )}

                {status === "online"
                  ? "Disconnect"
                  : status === "connecting"
                    ? "Connecting..."
                    : "Connect"}
              </button>
            </div>

            <p className="field-hint">
              Simulated device: <span className="mono">{SIMULATED_PLC_IP}</span>
            </p>
          </div>

          <div className={`status status--${status}`} role="status">
            <span className="status__indicator" aria-hidden="true" />

            <div>
              <p className="status__title">
                {status === "idle"
                  ? "Not connected"
                  : status === "connecting"
                    ? "Connecting"
                    : status === "online"
                      ? "Connected"
                      : "Connection failed"}
              </p>

              <p className="status__detail">
                {status === "idle"
                  ? "Enter an IP address to connect."
                  : message}
              </p>
            </div>
          </div>
        </section>

        <section
          className={`panel ${status === "online" ? "telemetry--active" : ""}`}
        >
          <div className="panel__header">
            <h2 className="panel__title">Device telemetry</h2>
            <span className="tag">
              {status === "online" ? "Live" : "Offline"}
            </span>
          </div>

          <div className="metrics">
            <div className="metric">
              <span className="metric__label">State</span>
              <strong className="metric__value metric__value--success">
                {telemetry?.state ?? "—"}
              </strong>
            </div>

            <div className="metric">
              <span className="metric__label">Latency</span>
              <strong className="metric__value">
                {telemetry !== null ? `${telemetry.latency} ms` : "—"}
              </strong>
            </div>

            <div className="metric">
              <span className="metric__label">Cycle counter</span>
              <strong className="metric__value">
                {telemetry?.cycleCounter ?? "—"}
              </strong>
            </div>
          </div>

          <p className="panel__note">
            {status === "online"
              ? "Metrics update every second."
              : "Connect to a device to view runtime metrics."}
          </p>
        </section>
      </main>

      <footer className="app-footer">
        PLC Connect · Simulated industrial connectivity · No physical PLC
        connection
      </footer>
    </div>
  );
}

export default App;
