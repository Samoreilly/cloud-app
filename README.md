# PathToHire

Monorepo for the job application tracker. The React app is in `frontend`. The Spring Boot API is in `backend`.

Calendar and application tracking are unchanged. Stripe, Google login, and the resume AI tools are not part of this repo.

## Run

Backend needs Java 17 and Maven.

```bash
cd backend
./mvnw spring-boot:run
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

The API listens on port 8080. The UI expects `VITE_API_BASE_URL=http://localhost:8080/api`.
