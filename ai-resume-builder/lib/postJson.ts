/** Posts JSON and returns the response body, or throws an Error with a message for the user. */
export async function postJson<T>(url: string, body: unknown): Promise<T> {
  return readResponse<T>(
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => {
      throw new Error("We couldn't reach the server. Check your connection and try again.");
    })
  );
}

export async function readResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    throw new Error(data?.error ?? "Something went wrong. Please try again.");
  }
  return data as T;
}
