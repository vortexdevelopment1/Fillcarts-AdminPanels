export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '***';
  const visible = local.slice(0, 1);
  return `${visible}***@${domain}`;
}

export function maskMobile(mobile: string): string {
  const digits = mobile.replace(/\s+/g, '');
  if (digits.length <= 4) return '******';
  return `******${digits.slice(-4)}`;
}
