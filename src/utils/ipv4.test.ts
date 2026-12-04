import { describe, it, expect } from "vitest";
import { isValidIPv4 } from "./ipv4";

describe("IPv4 validation", () => {
  it("accepts a valid IPv4 address", () => {
    expect(isValidIPv4("192.168.1.166")).toBe(true);
  });

  it("rejects an octet greater than 255", () => {
    expect(isValidIPv4("256.168.1.166")).toBe(false);
  });

  it("rejects an incomplete IP address", () => {
    expect(isValidIPv4("192.168.1")).toBe(false);
  });

  it("rejects non-numeric characters", () => {
    expect(isValidIPv4("hello")).toBe(false);
  });

  it("rejects an empty input", () => {
    expect(isValidIPv4("")).toBe(false);
  });

  it("accepts IPv4 boundary values", () => {
    expect(isValidIPv4("0.0.0.0")).toBe(true);
    expect(isValidIPv4("255.255.255.255")).toBe(true);
  });
});
