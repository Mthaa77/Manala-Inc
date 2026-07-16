/**
 * Shared client-side helper for submitting the public forms to their API
 * routes. All three forms (contact, newsletter, call-back) POST JSON and
 * receive the same `{ success, message, errors? }` envelope.
 */

export interface FormApiResponse {
  success?: boolean;
  message?: string;
  errors?: Record<string, string>;
}

export interface PostJsonResult {
  /** True when the HTTP request succeeded AND the payload reported success. */
  ok: boolean;
  /** True when the request itself failed at the network level. */
  networkError: boolean;
  data: FormApiResponse;
}

/**
 * POSTs `body` as JSON to `url` and normalises the outcome.
 * Never throws: network failures are reported via `networkError`.
 */
export async function postJson(url: string, body: unknown): Promise<PostJsonResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    let data: FormApiResponse = {};
    try {
      data = await res.json();
    } catch {
      // Non-JSON response — treat as a generic failure below.
    }

    return { ok: res.ok && data.success === true, networkError: false, data };
  } catch {
    return { ok: false, networkError: true, data: {} };
  }
}
