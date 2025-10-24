# 💬 React Fin Chat (TypeScript)

A minimal **React + TypeScript** chatbot UI scaffold designed for a **financial assistant** experience.

## ✨ Features

* 🧭 **Mobile-first responsive layout**
* 💬 **Interactive suggestion pills**
* ⌨️ **Character-by-character typing animation** (with skip option)
* 🧠 **Mock service** simulating backend responses**
* ⚙️ **Reusable modular components** for easy extension

---

## ⚙️ Quick Start

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Run the development server

```bash
npm run dev
```

### 3️⃣ Open your browser

Visit 👉 [http://localhost:5173](http://localhost:5173)

---

## 📁 Key Files

| File                            | Description                                               |
| ------------------------------- | --------------------------------------------------------- |
| `src/components/ChatWindow.tsx` | Main component handling chat flow and message rendering   |
| `src/hooks/useTypingEffect.ts`  | Custom hook for the typing animation logic                |
| `src/api/mockService.ts`        | Mock API service that simulates backend chatbot responses |
| `src/styles.css`                | Finley-inspired dark theme and responsive layout          |

---

## 🧠 Overview

**React Fin Chat** provides a lightweight, modern foundation for building conversational UIs.
It’s ideal for creating:

* 💬 Financial or budgeting assistants
* 💰 Expense planners or savings advisors
* 🤖 AI-driven chatbots with predefined conversation data

This scaffold focuses on clean code, responsiveness, and an intuitive chat experience.

---

## 🛠️ Tech Stack

| Category             | Technology                     |
| -------------------- | ------------------------------ |
| **Framework**        | React (Vite + TypeScript)      |
| **Language**         | TypeScript                     |
| **Styling**          | Custom CSS (Finley Dark Theme) |
| **State Management** | React Hooks                    |
| **Data Source**      | Mock JSON API                  |

---

## 🧩 Components Overview

### 🗨️ `ChatWindow.tsx`

Handles:

* User input and assistant replies
* Typing animation integration
* Suggestion pill rendering
* API response fetching and state management

### 🔤 `useTypingEffect.ts`

Implements a **smooth character-by-character typing animation** for assistant messages using controlled time intervals and cleanup logic.

### ⚙️ `mockService.ts`

Simulates API calls using mock JSON data (`sample-conversations-api-response.json`).
Easily replaceable with real backend integration (OpenAI, Azure OpenAI, etc).

---

## 💬 Example Chat Flow

### 👤 User:

> Can you help me plan a budget for a 7-day trip to Japan?

### 🤖 Assistant:

> “I've analyzed typical costs for your Japan journey.
> The estimated budget comes to **$2,400** for a memorable week-long experience.”

#### 💵 Budget Breakdown

| Category      | Amount |
| ------------- | ------ |
| Flights       | $1,100 |
| Accommodation | $600   |
| Dining        | $350   |
| Transport     | $250   |
| Experiences   | $100   |

#### 💰 Savings Plan

| Field         | Details         |
| ------------- | --------------- |
| Goal          | Japan Adventure |
| Weekly Amount | $150            |
| Timeline      | 16 weeks        |
| Target        | $2,400          |
| Account       | Finley Savings  |

🟣 **Actions:**
`[ Explore Details ]`     `[ Begin Saving ]`

---

## 🚀 Future Enhancements

* ✅ Integrate with real APIs (e.g., OpenAI / Azure OpenAI)
* ✅ Add currency conversion feature
* ✅ Export chats as PDF
* ✅ Add goal progress visualization
* ✅ Enable chat history and persistence
