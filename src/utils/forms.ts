/** Posts to Netlify Forms. The matching static forms live in public/__forms.html. */
export async function submitForm(name: 'enquiry' | 'exchange', data: Record<string, string>) {
  const body = new URLSearchParams({ 'form-name': name, ...data }).toString()
  const res = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
  if (!res.ok) throw new Error(`Form service answered ${res.status}`)
}
/** Returns a clean 10-digit Indian mobile number, or null. */
export function indianMobile(v: string) {
  const d = v.replace(/[\s()-]/g, '').replace(/^(\+?91|0)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(d) ? d : null
}
