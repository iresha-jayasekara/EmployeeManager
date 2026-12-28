# Employee API

Base URL: `http://127.0.0.1:4000`. Requests and responses are JSON. The API has no authentication and only accepts connections from the same machine.

## Employee

```json
{
  "id": "2",
  "first_name": "Lindsay",
  "last_name": "Trantow",
  "email": "lindsay@example.com",
  "number": "+94771234567",
  "gender": "F",
  "photo": ""
}
```

`id` and `photo` are set by the server and ignored in requests. The other fields are all required when adding or updating; the README lists their validation rules.

## Endpoints

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | `/employee` | `200`, array of employees | `400` |
| GET | `/employee/:empId` | `200`, employee | `400`, `404` |
| POST | `/employee` | `201`, new employee | `400` |
| PUT | `/employee/:empId` | `200`, updated employee | `400`, `404` |
| DELETE | `/employee/:empId` | `204`, no body | `400`, `404` |

### Search and sort: `GET /employee`

| Parameter | Values | Default |
|---|---|---|
| `search` | Text to find, ignoring case | No filter |
| `searchBy` | `first_name`, `last_name`, `email`, `number`, `gender` | Name, email and phone |
| `sortBy` | Same columns as `searchBy` | Order added |
| `order` | `asc`, `desc` | `asc` |

With `searchBy=gender`, search for `m`, `male`, `f` or `female`.

```bash
curl "http://127.0.0.1:4000/employee?search=gmail&searchBy=email&sortBy=last_name&order=desc"
```

### Add an employee

```bash
curl -X POST http://127.0.0.1:4000/employee \
  -H "Content-Type: application/json" \
  -d '{"first_name":"Lindsay","last_name":"Trantow","email":"lindsay@example.com","number":"0771234567","gender":"F"}'
```

## Errors

Every error has a `message`. Validation errors also list the invalid fields:

```json
{
  "message": "Validation failed",
  "errors": { "first_name": "First name must be 6 to 10 characters long" }
}
```
