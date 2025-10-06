"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";
import {
  Send,
  Sparkles,
  Loader2,
  MessageSquare,
  Brain,
  Zap,
} from "lucide-react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [chatResponse, setChatResponse] = useState("");
  const [streamChatResponse, setStreamChatResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeMode, setActiveMode] = useState<"simple" | "stream" | null>(
    null
  );

  const handleChat = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setActiveMode("simple");
    setChatResponse("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      setChatResponse(data.response);
    } catch {
      setChatResponse("Error: Failed to get response");
    } finally {
      setLoading(false);
    }
  };

  const handleStreamChat = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setActiveMode("stream");
    setStreamChatResponse("");

    try {
      const response = await fetch("/api/stream", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const reader = response?.body?.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const readable = await reader?.read();

        if (readable?.done) break;

        const chunk = decoder.decode(readable?.value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = JSON.parse(line.slice(6));
            setStreamChatResponse((prev) => prev + data);
          }
        }
      }
    } catch {
      setStreamChatResponse("Error: Failed to stream response");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(event.target.value);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4 pt-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 backdrop-blur-sm">
              <Brain className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-300">
                Powered by AI
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent tracking-tight">
              Neural Chat Interface
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Experience next-generation conversational AI with real-time
              streaming and intelligent responses
            </p>
          </div>

          {/* Input Section */}
          <Card className="shadow-2xl bg-slate-900/50 border-slate-800 backdrop-blur-xl">
            <CardHeader className="border-b border-slate-800">
              <CardTitle className="flex items-center gap-2 text-slate-100">
                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                  <MessageSquare className="w-5 h-5 text-purple-400" />
                </div>
                Compose Your Message
              </CardTitle>
              <CardDescription className="text-slate-400">
                Type your query and select your preferred response method
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="relative">
                <Input
                  value={message}
                  onChange={handleInputChange}
                  placeholder="Ask me anything..."
                  className="h-14 text-lg bg-slate-950/50 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-purple-500 focus:ring-purple-500/20 transition-all"
                  disabled={loading}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Zap className="w-5 h-5 text-slate-600" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Button
                  onClick={handleChat}
                  disabled={loading || !message.trim()}
                  className="h-14 text-base font-semibold text-white bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 border border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                  variant="outline"
                >
                  {loading && activeMode === "simple" ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Standard Response
                    </>
                  )}
                </Button>

                <Button
                  onClick={handleStreamChat}
                  disabled={loading || !message.trim()}
                  className="h-14 text-base font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50"
                >
                  {loading && activeMode === "stream" ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Streaming...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Stream Response
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Response Section */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Simple Chat Response */}
            <Card className="group shadow-2xl bg-slate-900/50 border-slate-800 backdrop-blur-xl hover:border-slate-700 transition-all duration-300">
              <CardHeader className="border-b border-slate-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-slate-100 flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-slate-800">
                      <Send className="w-4 h-4 text-slate-400" />
                    </div>
                    Standard Mode
                  </CardTitle>
                  <Badge className="bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700">
                    Complete
                  </Badge>
                </div>
                <CardDescription className="text-slate-500">
                  Full response delivered at once
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ScrollArea className="h-[450px] w-full rounded-xl border border-slate-800 bg-slate-950/50 backdrop-blur-sm">
                  <div className="p-6">
                    {chatResponse ? (
                      <div className="prose prose-invert prose-sm max-w-none">
                        <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                          {chatResponse}
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-[400px] text-slate-500">
                        <div className="text-center space-y-4">
                          <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-xl" />
                            <MessageSquare className="relative w-16 h-16 mx-auto opacity-50" />
                          </div>
                          <p className="text-sm font-medium">
                            Awaiting your message
                          </p>
                          <p className="text-xs text-slate-600">
                            Standard responses appear here
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Stream Chat Response */}
            <Card className="group shadow-2xl bg-slate-900/50 border-slate-800 backdrop-blur-xl hover:border-purple-800/50 transition-all duration-300">
              <CardHeader className="border-b border-slate-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-slate-100 flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                    </div>
                    Streaming Mode
                  </CardTitle>
                  <Badge className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-300 border-purple-500/30 hover:border-purple-500/50">
                    Real-time
                  </Badge>
                </div>
                <CardDescription className="text-slate-500">
                  Progressive token-by-token generation
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ScrollArea className="h-[450px] w-full rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950/50 to-purple-950/20 backdrop-blur-sm">
                  <div className="p-6">
                    {streamChatResponse ? (
                      <div className="prose prose-invert prose-sm max-w-none">
                        <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                          {streamChatResponse}
                          {loading && activeMode === "stream" && (
                            <span className="inline-block w-0.5 h-5 ml-1 bg-gradient-to-b from-purple-400 to-blue-400 animate-pulse" />
                          )}
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-[400px] text-slate-500">
                        <div className="text-center space-y-4">
                          <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-blue-500/30 rounded-full blur-2xl animate-pulse" />
                            <Sparkles className="relative w-16 h-16 mx-auto opacity-50" />
                          </div>
                          <p className="text-sm font-medium">Ready to stream</p>
                          <p className="text-xs text-slate-600">
                            Real-time responses appear here
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
