# PLC Connect

A responsive industrial connectivity monitor built with
React and TypeScript that simulates a connection to a
Programmable Logic Controller (PLC) and displays live
device telemetry.

## Overview

PLC Connect allows users to enter an IPv4 address,
establish a simulated PLC connection, monitor device
metrics, and disconnect from the device.

The application runs entirely in the browser and does
not require a physical PLC, backend server, external API,
or API key.

## Quick Start

### Prerequisites

Make sure the following tools are installed on your computer:

- Node.js 24.x (recommended and used during development)
- npm (included with Node.js)
- Git

Verify your installation:

```bash
node --version
npm --version
git --version
```

### Step 1 — Clone the repository

```bash
git clone https://github.com/tugce-dev/plc-connect.git
cd plc-connect
```

### Step 2 — Install dependencies

```bash
npm ci
```

This installs the dependencies using the committed
package-lock.json file for reproducible installations.

### Step 3 — Start the application

```bash
npm run dev
```

### Step 4 — Open the application

Open the local URL displayed in the terminal,
typically:

http://localhost:5173

The application is now ready to use.

## Requirements Coverage

| Requirement | Implementation |
| --- | --- |
| React and TypeScript | Type-safe React application |
| Simulated PLC at 192.168.1.166 | Dedicated PLC simulation module |
| Successful connection | Online status and live telemetry |
| Failed connection for other IPs | Clear connection error message |
| Setup on another computer | Step-by-step installation guide |

## How to Use

### Successful Connection

1. Enter `192.168.1.166`.
2. Click **Connect**.
3. Wait for the simulated connection to complete.
4. Observe the online status and live device metrics.
5. Click **Disconnect** to reset the connection.

### Failed Connection

Enter a different valid IPv4 address, such as
`192.168.1.20`, and click **Connect**.

The application displays a clear connection failure
message and keeps the telemetry unavailable.

### Invalid Input

Malformed IPv4 addresses and empty inputs are rejected
before a connection attempt is made.

## Features

- IPv4 address validation
- Asynchronous PLC connection simulation
- Idle, connecting, online and error states
- Loading indicator and connection feedback
- Connect and disconnect functionality
- Live device telemetry
- Automatic timer cleanup
- Responsive dark-themed interface
- Accessible connection status announcements
- Automated unit tests

## Simulation Behavior

| Parameter | Value |
| --- | --- |
| Simulated PLC IP | 192.168.1.166 |
| Connection delay | 800 ms |
| Telemetry update interval | 1000 ms |
| Device state | RUN |
| Initial latency | 4 ms |
| Simulated latency range | 3–6 ms |
| Initial cycle counter | 1284 |

While connected, the cycle counter increments every
second and latency is simulated within the defined range.

Disconnecting stops telemetry updates and clears the
displayed metrics. Reconnecting initializes a new
telemetry session.

## Architecture

The application separates presentation, input validation,
and PLC simulation logic.

```text
src/
├── services/
│   ├── plcSimulator.ts
│   └── plcSimulator.test.ts
├── utils/
│   ├── ipv4.ts
│   └── ipv4.test.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

- `App.tsx`: UI, connection state and lifecycle management.
- `plcSimulator.ts`: Simulated connection and telemetry logic.
- `ipv4.ts`: Reusable IPv4 validation.
- `*.test.ts`: Automated unit tests.
- `App.css` and `index.css`: Responsive styling.

## Technical Decisions

### Type Safety

TypeScript union types restrict the application to valid
connection states. Interfaces define the structure of
PLC telemetry, while discriminated unions represent
connection outcomes.

### State and Lifecycle Management

React hooks manage connection status, user input,
feedback messages and telemetry.

- `useState` manages reactive application data.
- `useEffect` manages telemetry updates and cleanup.
- `useRef` stores the pending connection timer.

### Separation of Concerns

IP validation and PLC simulation are independent of
the UI, making the core logic reusable and testable.

### Resource Management

Connection timeouts and telemetry intervals are cleaned
up when they are no longer needed.

### Immutability

Telemetry updates create new objects rather than
mutating previous state.

## Testing

Run the complete unit test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

The test suite covers:

- Valid and invalid IPv4 addresses
- IPv4 boundary values
- Successful and failed PLC connections
- Initial telemetry values
- Cycle counter increments
- Simulated latency range
- Telemetry immutability

## Verification

The following checks passed during development:

| Check | Result |
| --- | --- |
| IPv4 validation tests | 6/6 passed |
| PLC simulation tests | 6/6 passed |
| Total unit tests | 12/12 passed |
| TypeScript compilation | Passed |
| Production build | Passed |
| ESLint | Passed |

To reproduce these checks:

```bash
npm test
npm run lint
npm run build
```

## Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated production files are located in `dist/`.

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Vitest
- ESLint

## Limitations

PLC Connect is a frontend simulation. It does not
establish real network connections or communicate
with physical PLC hardware.

Device latency and cycle counter values are simulated.
Automated tests cover the core validation and simulation
logic rather than browser-level integration tests.