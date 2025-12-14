"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Send } from "lucide-react";

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);

  const conversations = [
    { id: "1", from: "Admin", lastMessage: "Thanks for your order!", unread: 2, date: "2 hours ago" },
    { id: "2", from: "Support Team", lastMessage: "Your project is progressing well", unread: 0, date: "Yesterday" },
    { id: "3", from: "Admin", lastMessage: "Payment received", unread: 1, date: "3 days ago" },
  ];

  const messages = [
    { id: "1", from: "Admin", message: "Hello! How can I help you today?", time: "2:30 PM" },
    { id: "2", from: "You", message: "Hi, I have a question about my order", time: "2:32 PM" },
    { id: "3", from: "Admin", message: "Sure, what's your order number?", time: "2:35 PM" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">Messages</h1>
        <p className="text-muted-foreground">
          Communicate with admin and support team
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Conversations</CardTitle>
            <CardDescription>Select a conversation to view messages</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 max-h-[600px] overflow-y-auto">
            {conversations.map((conv) => (
              <Card
                key={conv.id}
                className={`cursor-pointer transition-colors ${
                  selectedConversation === conv.id ? "bg-primary/10 border-primary" : ""
                }`}
                onClick={() => setSelectedConversation(conv.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{conv.from}</h3>
                    {conv.unread > 0 && (
                      <Badge variant="default">{conv.unread}</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                  <p className="text-xs text-muted-foreground mt-1">{conv.date}</p>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Chat</CardTitle>
            <CardDescription>
              {selectedConversation ? `Conversation with ${conversations.find(c => c.id === selectedConversation)?.from}` : "Select a conversation"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedConversation ? (
              <>
                {/* Messages */}
                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.from === "You" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[70%] rounded-lg p-3 ${
                        msg.from === "You"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}>
                        <p className="text-sm">{msg.message}</p>
                        <p className={`text-xs mt-1 ${
                          msg.from === "You" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}>
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <Textarea
                    placeholder="Type your message..."
                    className="min-h-[100px]"
                  />
                  <Button className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-[400px]">
                <p className="text-muted-foreground">Select a conversation to start chatting</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


