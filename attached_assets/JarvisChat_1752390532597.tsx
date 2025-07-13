
// src/modules/jarvis/JarvisChat.tsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function JarvisChat() {
  const [messages, setMessages] = useState([
    { role: "system", text: "Hi! I'm Jarvis. Ask me anything about your business." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input }]);
    setInput("");

    const res = await fetch("/api/jarvis/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: input })
    });
    const data = await res.json();
    setMessages((prev) => [...prev, { role: "assistant", text: data.response }]);
  };

  return (
    <div className="p-4 w-full max-w-2xl mx-auto">
      <Card className="h-[500px] overflow-y-auto p-4 mb-4 space-y-2">
        {messages.map((msg, idx) => (
          <CardContent key={idx} className={msg.role === "user" ? "text-right" : "text-left"}>
            <p className={msg.role === "user" ? "text-blue-600" : "text-gray-800"}>{msg.text}</p>
          </CardContent>
        ))}
      </Card>
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Jarvis anything..."
        />
        <Button onClick={handleSend}>Send</Button>
      </div>
    </div>
  );
}
