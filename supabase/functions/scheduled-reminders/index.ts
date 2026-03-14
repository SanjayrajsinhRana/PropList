export default async function handler(): Promise<Response> {
  return new Response(
    JSON.stringify({
      ok: true,
      message: "scheduled-reminders placeholder",
    }),
    { headers: { "content-type": "application/json" } },
  );
}
