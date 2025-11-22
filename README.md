# AI Text Humanizer

AI Text Humanizer is a web application designed to transform AI-generated text into natural, human-like content. It helps users bypass AI detection tools while maintaining the original meaning of their text.

## Features

*   **Text Humanization**: Transform robotic AI text into natural, human-like writing.
*   **Multiple Modes**:
    *   **Standard**: Balanced approach for general use.
    *   **Professional**: Formal tone suitable for business and academic contexts.
    *   **Casual**: Relaxed and conversational tone.
    *   **Creative**: More expressive and varied vocabulary.
*   **AI Detection**: Integrated AI score checking to verify humanness.
*   **History Tracking**: Save and manage past humanization sessions.
*   **Custom Settings**: Adjust humanness levels and preserve technical terms.
*   **Diff Viewer**: Compare original and humanized text side-by-side.

## Tech Stack

### Frontend
*   **Framework**: React (Vite)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS v4
*   **UI Components**: Custom components, Lucide React icons
*   **State Management**: React Context, React Query
*   **Routing**: React Router DOM
*   **Forms**: React Hook Form + Zod
*   **Notifications**: Sonner

### Backend
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Language**: TypeScript
*   **Database**: PostgreSQL (via Prisma ORM)
*   **Authentication**: JWT (JSON Web Tokens)
*   **AI Integration**: Google Gemini API (Primary), Groq API (Fallback)

## Prerequisites

*   Node.js (v18 or higher)
*   PostgreSQL installed and running
*   npm or yarn

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ai-text-humanizer
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=3000
DATABASE_URL="postgresql://user:password@localhost:5432/humanizer_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key"
GEMINI_API_KEY="your-google-gemini-api-key"
GROQ_API_KEY="your-groq-api-key"
```

Run database migrations:

```bash
npx prisma migrate dev --name init
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd ../frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the development server:

```bash
npm run dev
```

## Running the Application

1.  Ensure the backend server is running on port 3000.
2.  Ensure the frontend server is running (usually port 5173).
3.  Open your browser and navigate to `http://localhost:5173`.
4.  Register a new account or login to access the dashboard.

## License

This project is licensed under the MIT License.
