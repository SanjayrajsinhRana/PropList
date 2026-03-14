export default async function handler(request: Request): Promise<Response> {
  const payload = await request.json().catch(() => ({}));

  return new Response(
    JSON.stringify({
      ok: true,
      message: "send-email placeholder",
      payload,
    }),
    { headers: { "content-type": "application/json" } },
  );
}
