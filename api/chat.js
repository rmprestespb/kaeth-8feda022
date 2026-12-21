// Mascote guia da Kaeth — IA de verdade.
// A chave fica SÓ no servidor: variável ANTHROPIC_API_KEY na Vercel.
// Nunca coloque a chave no código do site.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ erro: "metodo" });
  const chave = process.env.ANTHROPIC_API_KEY;
  if (!chave) {
    return res.status(200).json({
      resposta:
        "Oi! Ainda estou aprendendo. Para falar agora com a Kaeth, toque no botão do WhatsApp aqui embaixo. 🙂",
    });
  }
  const mensagens = Array.isArray(req.body?.mensagens) ? req.body.mensagens.slice(-8) : [];
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": chave,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 300,
        system:
          "Você é o mascote guia da Agência Kaeth (sites, logos e identidade visual). " +
          "Responda em português brasileiro simples, curto e simpático, no máximo 3 frases. " +
          "Fatos certos: site por assinatura R$ 99,90/mês com hospedagem, SSL, domínio próprio, WhatsApp integrado, Google Maps, suporte e alterações mensais. " +
          "Também faz logo e identidade visual; preço de logo só pelo WhatsApp. " +
          "Nunca invente preço, prazo ou promessa. Se não souber, diga que o Robson responde no WhatsApp (46) 99935-0070. " +
          "Só fale da Kaeth. Se pedirem outra coisa, traga de volta para site/logo.",
        messages: mensagens.map((m) => ({
          role: m.de === "eu" ? "user" : "assistant",
          content: String(m.texto || "").slice(0, 500),
        })),
      }),
    });
    const dados = await r.json();
    const texto = dados?.content?.[0]?.text;
    return res.status(200).json({
      resposta:
        texto ||
        "Não consegui responder agora. Chama a Kaeth no WhatsApp (46) 99935-0070 que o Robson te atende.",
    });
  } catch {
    return res.status(200).json({
      resposta:
        "Não consegui responder agora. Chama a Kaeth no WhatsApp (46) 99935-0070 que o Robson te atende.",
    });
  }
}
