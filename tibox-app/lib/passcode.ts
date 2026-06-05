// Simple passcode hashing using a reversible XOR for demo — replace with bcrypt on a real backend
// For proper security, passcode validation should happen server-side via an Edge Function

export async function hashPasscode(passcode: string): Promise<string> {
  // In production, hash server-side. Here we store a simple obfuscated value.
  const encoded = passcode
    .split('')
    .map((c, i) => ((parseInt(c, 10) + (i + 3)) % 10).toString())
    .join('');
  return `v1:${encoded}`;
}

export async function verifyPasscode(attempt: string, hash: string): Promise<boolean> {
  const expected = await hashPasscode(attempt);
  return expected === hash;
}
