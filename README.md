# User Weather Dashboard

A Next.js application for viewing and saving user information with current weather data based on user location. Built with **Next.js**, **Redux Toolkit**, and **ShadCN UI**.


## Tech Stack

- **Frontend**: Next.js 13 (App Router)
- **State Management**: Redux Toolkit
- **UI Library**: ShadCN UI components + TailwindCSS
- **Backend**: Next.js API routes
- **Database**: MySQL + Prisma ORM
- **APIs**:
  - Random User API: https://randomuser.me/api/
  - Open-Meteo Weather API: https://open-meteo.com/en/docs

## Installation

1. Clone the repository:

```bash
git clone https://github.com/BogdanVituk/test-task.git
cd test-task
```

npm install

Create a .env file at the root:

DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
NEXT_PUBLIC_USERS_API="https://randomuser.me/api/"
NEXT_PUBLIC_WEATHER_API="https://api.open-meteo.com/v1/forecast"

Run Prisma migrations:

npx prisma migrate dev --name init

Start the development server:
npm run dev


BONUS POINTS
- Update current temperature periodically (every 5 minutes); - realize
- Use Next.js API for handling all 3rd party requests - realize
- Store saved user in a local file, in-memory service or any DB instead of localStorage - realize
- Responsive design (look good on smaller devices) - realize