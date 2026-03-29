import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function TikTokAIFull() {
  const [topic, setTopic] = useState("");
  const [script, setScript] = useState("");
  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [imagePrompt, setImagePrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState("");

  const callAI = async (prompt) => {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await res.json();
    return data.choices?.[0]?.message?.content || "";
  };

  const generateAll = async () => {
    if (!topic || !apiKey) return;
    setLoading(true);

    const scriptPrompt = `Viết kịch bản TikTok viral 30-45s về: ${topic}`;
    const captionPrompt = `Viết caption TikTok gây tò mò về: ${topic}`;
    const hashtagPrompt = `Tạo 10 hashtag TikTok viral về: ${topic}`;
    const imagePromptGen = `Viết prompt tạo ảnh/video cinematic về: ${topic}`;

    try {
      const [s, c, h, i] = await Promise.all([
        callAI(scriptPrompt),
        callAI(captionPrompt),
        callAI(hashtagPrompt),
        callAI(imagePromptGen),
      ]);

      setScript(s);
      setCaption(c);
      setHashtags(h);
      setImagePrompt(i);
    } catch (e) {
      console.log(e);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex items-center justify-center">
      <Card className="w-full max-w-3xl rounded-2xl shadow-xl">
        <CardContent className="p-6 space-y-4">
          <h1 className="text-2xl font-bold">TikTok AI Factory 🚀</h1>

          <input
            className="w-full p-3 border rounded-xl"
            placeholder="Chủ đề TikTok..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <input
            className="w-full p-3 border rounded-xl"
            placeholder="API Key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />

          <Button onClick={generateAll} disabled={loading}>
            {loading ? "Đang build content..." : "Generate ALL 🔥"}
          </Button>

          <div className="space-y-3">
            <Box title="🎬 Script" content={script} />
            <Box title="🧠 Caption" content={caption} />
            <Box title="#️⃣ Hashtags" content={hashtags} />
            <Box title="🎨 Prompt ảnh/video" content={imagePrompt} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Box({ title, content }) {
  return (
    <div className="bg-white p-3 rounded-xl">
      <strong>{title}</strong>
      <p className="whitespace-pre-wrap mt-2">{content || "..."}</p>
    </div>
  );
}
