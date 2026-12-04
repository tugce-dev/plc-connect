export function isValidIPv4(ipAddress: string): boolean {
  const parts = ipAddress.split(".");

  if (parts.length !== 4) {
    return false;
  }
  return parts.every((part) => {
    if (!/^[0-9]{1,3}$/.test(part)) {
      return false;
    }

    const number = Number(part);

    return number >= 0 && number <= 255;
  });
}
