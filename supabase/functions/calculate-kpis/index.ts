export default async function handler(): Promise<Response> {
  return new Response(
    JSON.stringify({
      ok: true,
      message: "calculate-kpis placeholder",
    }),
    { headers: { "content-type": "application/json" } },
  );
}
