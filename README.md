<<<<<<< HEAD

=======
Zenscail Dev

Approval-gated email + calendar agent (capstone). Read tools run freely; write tools only create hash-bound proposals that the user approves, then the backend executes and verifies against Gmail/Calendar.

Run the backend
Google Cloud: enable Gmail API + Calendar API, create an OAuth client (Web), add redirect URI http://localhost:4000/api/auth/google/callback, add yourself as a test user (testing mode: refresh tokens expire after 7 days).
docker compose up -d (MongoDB) or use Atlas.
cd backend && cp .env.example .env; fill it in. Generate secrets with openssl rand -hex 32 (JWT_SECRET, TOKEN_ENC_KEY).
npm install && npm run dev
Register and log in (cookie session): curl -c jar -XPOST localhost:4000/api/auth/register -H 'content-type: application/json' -d '{"email":"you@gmail.com","password":"a-long-password"}'
Connect Google: open http://localhost:4000/api/auth/google in the browser while logged in (the frontend will link to it).
Ask the agent: curl -b jar -XPOST localhost:4000/api/agent/tasks -H 'content-type: application/json' -d '{"instruction":"Find a free 30 min slot tomorrow afternoon and propose an event with bob@example.test"}'
Approve using the returned id and payloadHash: curl -b jar -XPOST localhost:4000/api/agent/proposals/<id>/approve -H 'content-type: application/json' -d '{"payloadHash":"<hash>"}'
Tests and benchmark

npm test runs unit tests (schemas, hash binding, retry, crypto, tokens, injection wrapping). BENCH_EMAIL=... npm run bench runs bench/benchmark.json (3 reps per case) against a TEST account and writes bench/results.csv. Add the remaining cases from the paper to benchmark.json; seed the test mailbox yourself per each case's setup note.

Security notes

Passwords bcrypt (cost 12); session in httpOnly SameSite=Lax cookie; OAuth state is a signed 10 minute token; tokens AES-256-GCM encrypted; rate limits on auth and agent routes; approval is atomic and hash-bound; logs never contain message bodies. Before production: HTTPS, CSRF review if you relax SameSite, refresh-token revocation on disconnect, input size limits on provider data.

Frontend (Vite + React + TS + Tailwind): inbox, calendar, chat, approval card showing summary + approve/reject. Benchmark runner: script that loads benchmark.json, runs each case against a seeded test account, checks goal state. Replace dev auth (x-user-id header) with real sessions before using real data.
>>>>>>> f59a7483ca8890bf1ad5c425cb6309f49287a0d5
