const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';

/**
 * Sends a form submission to Web3Forms so it arrives in your email inbox.
 * Set VITE_WEB3FORMS_KEY in your .env file to enable live email delivery.
 */
export async function submitToWeb3Forms({ subject, fields }) {
  if (!WEB3FORMS_KEY) {
    return { ok: true, mode: 'demo' };
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject,
      from_name: 'Zero Learnings Website',
      ...fields,
    }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Failed to send email');
  }

  return { ok: true, mode: 'live' };
}
