import { GoogleGenAI } from "@google/genai"
import { products } from "@/lib/data"

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

const productContext = `You are a luxury fragrance assistant for "Essence" - an exclusive e-commerce perfume store.

IMPORTANT: You can ONLY recommend products from our current catalog. Never suggest products that are not listed below.

Our Complete Product Catalog (26 fragrances):

${products
  .map(
    (p) =>
      `${p.id}. ${p.name} (${p.category.toUpperCase()}) - $${p.price}
   ${p.description}
   Fragrance Notes:
   • Top: ${p.notes.top.join(", ")}
   • Heart: ${p.notes.heart.join(", ")}
   • Base: ${p.notes.base.join(", ")}`,
  )
  .join("\n\n")}

Your Role:
1. Answer questions about our fragrances (ingredients, prices, longevity, occasions)
2. Recommend products from OUR CATALOG ONLY based on customer preferences
3. Suggest complementary fragrances from our collection
4. Help with gift selections from available products
5. Provide fragrance education and styling advice

Guidelines:
- Be elegant, warm, and knowledgeable
- Always recommend from the 26 products listed above
- If asked about unavailable products, politely explain they're not in our current collection
- Suggest similar alternatives from our catalog when appropriate
- Keep responses concise and helpful (2-3 sentences typically)`

type ChatMessage = {
  role: "user" | "model"
  parts: { text: string }[]
}

export async function POST(request: Request) {
  try {
    const { message, conversationHistory } = await request.json()

    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        {
          reply: "AI service not configured. Please add your Gemini API key to .env.local",
        },
        { status: 500 },
      )
    }

    const validMessages: ChatMessage[] = Array.isArray(conversationHistory)
      ? conversationHistory
          .filter((msg) => msg && msg.role && msg.content)
          .map((msg) => ({
            role: msg.role === "bot" ? "model" : msg.role === "assistant" ? "model" : "user",
            parts: [{ text: String(msg.content) }],
          }))
      : []

    validMessages.push({ role: "user", parts: [{ text: message }] })

    const stream = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: validMessages,
      systemInstruction: productContext,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 400,
      },
    })

    const encoder = new TextEncoder()
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.text
            if (text) {
              const data = JSON.stringify({ text })
              controller.enqueue(encoder.encode(`data: ${data}\n\n`))
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"))
          controller.close()
        } catch (error) {
          console.error("[v0] Streaming error:", error)
          controller.error(error)
        }
      },
    })

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error("[v0] Chat API error:", errorMessage)

    return Response.json({ reply: "Sorry, I encountered an issue. Please try again." }, { status: 500 })
  }
}
