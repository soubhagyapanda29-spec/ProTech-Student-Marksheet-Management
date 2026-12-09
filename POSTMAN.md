# Postman quick start

Set `baseUrl` to `http://localhost:5000/api`.

1. `POST {{baseUrl}}/auth/login` with JSON `{ "email": "teacher@protech.demo", "password": "Teacher@123" }`.
2. Copy `token` from the response and set collection authorization to Bearer Token.
3. Test `GET {{baseUrl}}/students`, `GET {{baseUrl}}/subjects`, `GET {{baseUrl}}/exams`.
4. Create an exam with `POST {{baseUrl}}/exams` and create marks with `POST {{baseUrl}}/marks`.
5. Log in as student and call `GET {{baseUrl}}/marks/my-results`.

Expected authorization checks: a student token calling `GET /students` or `POST /marks` should receive `403 Forbidden`. An invalid login should receive `401 Unauthorized`. Marks above the exam maximum should receive `400 Bad Request`.
