# MedQueue – AI-Assisted Patient Triage and Assignment System

MedQueue is a full-stack healthcare platform designed to streamline **AI-powered patient triage**, **automated doctor assignment**, and **real-time case notifications**. Built using modern technologies including **NestJS**, **Next.js**, **Redis**, **BullMQ**, **FastAPI (with Ollama)**, and **PostgreSQL**, MedQueue enhances clinical workflows and minimizes manual overhead in hospitals and clinics.

---

## Features

-  **Secure Authentication** – Role-based login using JWT (stored in cookies)
-  **Patient Case Submission** – Simple, guided form for inputting symptoms
-  **AI-Based Triage** – FastAPI + Ollama (LLM) powered diagnosis suggestions
-  **Queue Workers** – BullMQ for decoupled task handling (triage, assignment, notifications)
-  **Automatic Doctor Assignment** – Load-balanced matching of doctors to cases
-  **Real-Time Notifications** – WebSocket alerts with fallback for missed updates
-  **Role-Specific Dashboards** – Separate experiences for patients and doctors
-  **Modern UI** – Built using TailwindCSS and shadcn/ui

---

## Tech Stack

| Layer       | Tech Used                            |
|-------------|--------------------------------------|
| Frontend    | Next.js (App Router), Tailwind, shadcn/ui |
| Backend     | NestJS                               |
| AI Engine   | FastAPI + Ollama (Mistral)           |
| Queues      | Redis + BullMQ                       |
| Database    | PostgreSQL + Prisma ORM              |
| Auth        | JWT (cookie-based) + Role Guards     |
| Realtime    | WebSockets (Socket.IO Gateway)       |

---

## Setup Instructions

### Prerequisites

- Node.js >= 18.x
- Python >= 3.8
- Redis server
- PostgreSQL
- [Ollama](https://ollama.com/) (running locally)
- Docker (optional)

---

### Backend (NestJS)

```bash
cd backend
npm install
npx prisma generate
npm run start:dev

# Ensure Redis is running locally or through Docker.
```

## AI Service (FastAPI + Ollama)
```bash
cd aiService
python -m venv myenv
source myenv/Scripts/activate  # or .\myenv\bin\activate on Mac
pip install -r requirements.txt
ollama run mistral
uvicorn main:app --reload
# Ollama should be running locally or with docker on http://localhost:11434.
```

## Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev

# App will be available at http://localhost:3000.
```

## Key Functionalities
### Auth Flow
- **/signUp** - Register as Patient or Doctor
- **/login** - Authenticate and store JWT in cookie,
JWT is validated in every backend request using a custom strategy.

### Patient Flow

- Submit symptoms
- AI triages case
- Doctor is auto-assigned
- Status updates reflected in dashboard

### Doctor Flow
- Receives real-time WebSocket notifications on new assignments
- Missed notifications are sent on login and marked as read
- Doctor dashboard lists all assigned and past cases

### Queue Workers (BullMQ)
Each worker handles a decoupled responsibility:

- triage.worker.ts: Sends symptoms to AI, updates case with triage result
- assignment.worker.ts: Assigns doctor based on load
- notification.worker.ts: Sends or stores WebSocket notifications

Run each manually or orchestrate via Docker:

```bash
ts-node src/workers/triage.worker.ts  
ts-node src/workers/assignment.worker.ts
ts-node src/workers/notification.worker.ts

# You can also give a name in package.json(e.g. npm run worker)
```

### Real-Time WebSocket Notification
- Endpoint: /notifications
- On connect: JWT cookie is verified, missed notifications are sent
- New cases are pushed to the doctor dashboard instantly

### Future Improvements
- Dockerize entire stack for production deployment
- Add analytics dashboard for admins
- Enable chat between patient and doctor
- Add fine-grained role permissions
- Improve AI with Retrieval-Augmented Generation (RAG)

### If you found this helpful, consider giving it a star on GitHub!



