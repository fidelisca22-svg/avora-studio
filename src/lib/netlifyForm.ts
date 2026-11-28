/**
 * Sends a form to Netlify Forms. Works once the site is deployed on Netlify:
 * submissions appear in Netlify → Forms, and Netlify can email each one to
 * Camila (Site configuration → Forms → Form notifications).
 * Locally (npm run dev) there is no Netlify, so this returns false.
 *
 * Every form name and field must also exist in public/__forms.html so
 * Netlify can detect it at deploy time.
 */
export async function submitNetlifyForm(formName: string, form: HTMLFormElement): Promise<boolean> {
  const data = new FormData(form);
  const body = new URLSearchParams();
  body.set("form-name", formName);
  for (const key of new Set(data.keys())) {
    const values = data.getAll(key).map(String).filter(Boolean);
    body.set(key, values.join(", "));
  }
  try {
    const res = await fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** SSN / ITIN-like patterns (123-45-6789, 9 straight digits). Never accepted in forms. */
export const SENSITIVE_NUMBER = /\b\d{3}[-\s]?\d{2}[-\s]?\d{4}\b/;
