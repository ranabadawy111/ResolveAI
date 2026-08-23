# ResolveAI — AI Support Operations Dashboard

A polished, frontend-first AI support operations dashboard built with React and TypeScript.

ResolveAI is designed as a modern customer support workspace where support teams can manage customers, create and track tickets, monitor notifications, configure workspace preferences, and interact with an AI Copilot for contextual support assistance.

The project is intentionally built to work without a backend or API keys, making it fully deployable as a standalone frontend demo while keeping the architecture ready for a real production backend.

## 🚀 Live Demo

[Live Demo →](https://resolve-ai-two-rosy.vercel.app)

## ✨ Overview

ResolveAI focuses on the workflow of a modern customer support team rather than being a simple CRUD dashboard.

The application includes:

- Customer management
- Support ticket creation and management
- Ticket search and filtering
- AI-powered support assistance
- Context-aware Copilot responses
- Notifications
- Demo authentication
- Workspace settings
- Help center / FAQ
- Persistent browser data
- Responsive dashboard UI
- Dark workspace design
- Redux Toolkit state management
- RTK Query data layer

All demo functionality works entirely on the frontend using localStorage, so the project requires:

- No backend
- No database
- No API keys
- No external AI service

---

## 🎯 Key Features

### 🔐 Demo Authentication

A frontend authentication flow with:

- Login
- Logout
- Protected dashboard routes
- Persistent authentication state
- localStorage-based session persistence

The authentication layer is intentionally designed for demonstration purposes.

For production, it can be replaced with a real authentication API without changing the overall UI architecture.

---

### 👥 Customer Management

Support teams can add customers directly from the dashboard.

Each customer can have:

- Name
- Email
- Subscription plan
- Customer health status

Customer data is persisted in localStorage so changes remain available after refreshing the application.

---

### 🎫 Ticket Management

Create support tickets with:

- Subject
- Customer
- Priority
- Channel
- Category
- Message

Tickets can also be searched and filtered to help support agents quickly locate relevant conversations.

---

### 🤖 AI Copilot

ResolveAI includes a frontend AI Copilot designed to simulate contextual support assistance.

The Copilot can respond based on the current support context instead of using a completely static chatbot response.

The current implementation intentionally uses a local response engine so the project can run without:

- OpenAI API keys
- Backend services
- External AI providers

This makes the AI experience fully deployable in a portfolio environment.

#### Production AI Architecture

For a real application, the frontend should never expose an LLM API key.

The existing data layer can be connected to a backend endpoint such as:

```text
React Application
       ↓
RTK Query
       ↓
Backend API
       ↓
AI Service / LLM Provider
       ↓
Response
       ↓
React Application
```
