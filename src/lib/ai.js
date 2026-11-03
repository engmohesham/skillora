import { lang } from "@/lib/api";

// The demo assistant answers from the catalog with simple keyword rules and "streams" the reply word by word,
// the same callbacks a real SSE endpoint would drive (meta → delta* → done | error). To plug in a model,
// POST the body to your endpoint and call onDelta for every chunk it streams back.
export async function streamChat(body, { onMeta, onDelta, onDone, onError, signal }) {
  const { reply, remember } = await import("@/lib/assistantDemo");
  try {
    const conversation = body.conversation || `c${Date.now()}`;
    onMeta?.({ conversation });
    const text = reply(body.message, body.locale ?? lang(), body.course);
    for (const word of text.split(/(\s+)/)) {
      if (signal?.aborted) return;
      onDelta(word);
      await new Promise((r) => setTimeout(r, 18));
    }
    const id = `a${Date.now()}`;
    remember(conversation, body.message, text, id);
    onDone?.({ id });
  } catch (e) {
    if (e.name !== "AbortError") onError({ message: lang() === "en" ? "The assistant is unavailable. Try again." : "المساعد مش متاح دلوقتي. جرّب تاني." });
  }
}
