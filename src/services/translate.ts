export async function translateText(text: string, targetLang: string) {
  const res = await fetch(`https://libretranslate.com/translate`, {
    method: "POST",
    body: JSON.stringify({
      q: text,
      target: targetLang,
    }),
    headers: { "Content-Type": "application/json" },
  });

  const data = await res.json();
  return data.translatedText;
}
