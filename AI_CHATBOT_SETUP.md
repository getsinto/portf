# AI Chatbot Setup Guide

## 🤖 What's Been Implemented

### Chat Widget Features ✅
- ✅ Floating chat button (bottom right)
- ✅ Expandable/collapsible chat window
- ✅ Unread message indicator
- ✅ Typing indicator
- ✅ Message history
- ✅ Quick action buttons
- ✅ Suggested questions
- ✅ Auto-scroll to latest message

### AI Capabilities ✅
- ✅ Answers questions about services
- ✅ Provides pricing information
- ✅ Explains technologies used
- ✅ Shares portfolio information
- ✅ Helps with ordering process
- ✅ General support queries
- ✅ Context-aware responses
- ✅ Session-based conversation memory

### Chat Interface ✅
- ✅ Message bubbles (user vs AI)
- ✅ Timestamps
- ✅ Typing animations
- ✅ Clean, modern design
- ✅ Mobile responsive
- ✅ Dark mode support

## 📁 Files Created

```
src/
├── components/
│   └── chat/
│       └── ChatWidget.tsx          # Main chat widget component
│
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts             # Chat API with Gemini
│   └── (root)/
│       ├── page.tsx                 # Updated home page
│       └── contact/
│           └── page.tsx             # Contact page
│
└── components/
    └── 3d/
        └── HeroScene.tsx            # 3D background animation
```

## 🔧 Setup

### 1. Add Google Gemini API Key

Add to `.env.local`:
```bash
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from [Google AI Studio](https://ai.google.dev)

### 2. Chat Widget

The chat widget is already included in the root layout and appears on all public pages.

### 3. Customization

Customize the system prompt in `src/app/api/chat/route.ts`:

```typescript
const systemPrompt = `You are a helpful customer support assistant...

// Add your own context here
`;
```

## 💡 How It Works

### User Flow
1. User clicks chat button (bottom right)
2. Chat window opens
3. User types message or clicks suggested question
4. Request sent to `/api/chat`
5. Gemini AI processes message with context
6. Response displayed in chat
7. Conversation continues

### API Flow
```typescript
POST /api/chat
Body: {
  message: "What services do you offer?",
  history: [...previous messages]
}

Response: {
  response: "We offer web development, mobile apps..."
}
```

## 🎨 Customization

### Change System Prompt
Edit `src/app/api/chat/route.ts`:
```typescript
const systemPrompt = `Your custom system prompt here...`;
```

### Modify Suggested Questions
Edit `src/components/chat/ChatWidget.tsx`:
```typescript
const suggestedQuestions = [
  "Your custom question 1",
  "Your custom question 2",
  // ...
];
```

### Change Widget Position
Edit `ChatWidget.tsx`:
```typescript
// Change from bottom-right to bottom-left
className="fixed bottom-6 left-6 ..."
```

## 🚀 Features

### Interactive Elements
- ✅ Chat button with notification badge
- ✅ Suggested questions on open
- ✅ Typing indicators
- ✅ Timestamps
- ✅ Message history
- ✅ Loading states

### AI Features
- ✅ Context-aware responses
- ✅ Conversation history
- ✅ Personalized (logged-in users)
- ✅ Knowledge base (services, projects)
- ✅ Natural language understanding

### UX Features
- ✅ Smooth animations
- ✅ Auto-scroll
- ✅ Mobile responsive
- ✅ Keyboard navigation
- ✅ Easy to close/minimize

## 🎨 Design

- Floating button: Bottom right corner
- Chat window: 384px wide, 600px tall
- Colors: Matches portfolio theme
- Animations: Smooth transitions
- Icons: Lucide React icons

## 📊 Analytics (Optional)

Add analytics tracking:
```typescript
// Track when chat is opened
// Track message count
// Track common questions
// Track satisfaction ratings
```

## 🔐 Security

- ✅ Rate limiting (can be added)
- ✅ Content filtering (handled by Gemini)
- ✅ Input sanitization
- ✅ Error handling
- ✅ Fallback responses

## 🧪 Testing

### Test the Chatbot
1. Start dev server: `npm run dev`
2. Open any public page
3. Click chat button
4. Try suggested questions
5. Ask custom questions
6. Test conversation flow

### Test Cases
- ✅ Ask about services
- ✅ Ask about pricing
- ✅ Ask about technologies
- ✅ Ask about projects
- ✅ Test conversation memory
- ✅ Test error handling

## 📝 Usage Examples

### Basic Message
```typescript
const response = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    message: "What services do you offer?",
    history: []
  })
});
```

### With History
```typescript
const response = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    message: "How much does a website cost?",
    history: previousMessages.slice(-5)
  })
});
```

## 🎯 Next Steps

### Optional Enhancements
1. Save chat history to database
2. Add handoff to human admin
3. Add message ratings
4. Add analytics dashboard
5. Add multi-language support
6. Add voice input
7. Add chat export
8. Add conversation themes

## 📚 Documentation

- **Google Gemini Docs**: https://ai.google.dev/docs
- **API Documentation**: See `/api/chat/route.ts`
- **Component Usage**: See `ChatWidget.tsx`

---

**Status**: ✅ Chatbot Complete  
**Version**: 1.0.0  
**AI Model**: Gemini Pro


