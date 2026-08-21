# Exam App

React + TypeScript frontend for the [Exam App API](https://exam-app.elevate-bootcamp.cloud/api-docs), structured by feature.

## Scripts

```bash
npm install
npm run dev
npm run build
```

API base URL is `VITE_API_BASE_URL` in `.env`.

## Folder structure

```
src/
  app/                 # providers, router, layouts
  features/
    auth/              # login, register (email OTP), password reset
    diplomas/          # diploma catalog
    exams/             # exams per diploma
    questions/         # timed quiz
    submissions/       # results and history
    profile/           # account settings
  shared/
    api/               # axios client
    components/        # shared UI and route guards
    constants/
    hooks/
    lib/
    types/
```

## Auth flow

1. Register: send email OTP → confirm code → create account
2. Login with **username** and password
3. JWT is stored locally and sent as `Authorization: Bearer`

## Student flow

Diplomas → exams → timed quiz → score + answer review → profile
"# exam-app" 
"# exam-app" 
