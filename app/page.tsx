"use client";

import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  SandpackFileExplorer,
  useSandpack,
} from "@codesandbox/sandpack-react";
import { SendIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

function CustomFileTabs() {
  const { sandpack } = useSandpack();
  const { visibleFiles, activeFile, setActiveFile, closeFile } = sandpack;

  return (
    <div className="flex items-center bg-[#151515] border-b border-[#2a2a2a] overflow-x-auto">
      {visibleFiles.map((path) => {
        const fileName = path.split("/").pop() || path;
        const isActive = activeFile === path;

        return (
          <div
            key={path}
            className={`flex items-center gap-2 px-3 py-2 text-sm border-r border-[#2a2a2a] group cursor-pointer ${
              isActive
                ? "bg-[#1e1e1e] text-white"
                : "bg-[#151515] text-gray-400 hover:bg-[#1a1a1a]"
            }`}
          >
            <span onClick={() => setActiveFile(path)}>{fileName}</span>
            {visibleFiles.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  closeFile(path);
                }}
                className="opacity-0 group-hover:opacity-100 h-5 w-5 p-0 hover:bg-[#2a2a2a]"
                aria-label={`Close ${fileName}`}
              >
                <XIcon size={14} />
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([
    {
      role: "assistant",
      content: "Hello! I'm your AI coding assistant. Describe the application you want to build, and I'll generate the code for you.",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput("");

    // TODO: Integrate with LLM API
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'll help you build that! (LLM integration coming soon)",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Left Side - Sandpack Editor & Preview */}
      <div className="flex-1 border-r border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="h-full">
          <SandpackProvider
            template="react"
            theme="dark"
            options={{
              visibleFiles: ["/App.js", "/styles.css"],
              activeFile: "/App.js",
            }}
            files={{
              "/App.js": `export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui' }}>
      <h1>Welcome to AI Code Generator</h1>
      <p>Use the chat on the right to describe your app!</p>
    </div>
  );
}`,
              "/styles.css": `body {
  margin: 0;
  padding: 0;
}`,
            }}
          >
            <SandpackLayout style={{ height: "100vh" }}>
              <SandpackFileExplorer style={{ height: "100vh" }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <CustomFileTabs />
                <SandpackCodeEditor
                  style={{ flex: 1 }}
                  showLineNumbers
                  showInlineErrors
                  wrapContent
                  showTabs={false}
                />
              </div>
              <SandpackPreview
                style={{ height: "100vh" }}
                showNavigator
                showOpenInCodeSandbox={false}
              />
            </SandpackLayout>
          </SandpackProvider>
        </div>
      </div>

      {/* Right Side - AI Chat */}
      <div className="w-[400px] flex flex-col bg-white dark:bg-zinc-900">
        {/* Header */}
        <Card className="p-4 border-b border-zinc-200 dark:border-zinc-800 rounded-none border-x-0 border-t-0">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            AI Assistant
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Describe your app and I'll build it
          </p>
        </Card>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <Card
                  className={`max-w-[80%] ${
                    message.role === "user"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap p-3">{message.content}</p>
                </Card>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex gap-2">
            <Input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Describe your app..."
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!input.trim()}
              size="icon"
            >
              <SendIcon size={18} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
