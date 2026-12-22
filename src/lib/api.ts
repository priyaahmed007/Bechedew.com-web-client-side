import { authClient } from "./auth-client";

export async function api(path: string, method = "GET", body?: object) {
  const { data } = await authClient.token();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${data?.token}` },
    body: body && JSON.stringify(body),
  });
  const result = await res.json();
  if (!res.ok) throw new Error(result.message);
  return result;
}
