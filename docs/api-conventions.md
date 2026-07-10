# API Conventions

## Base URL

`/api/users`

## Response Format

All API responses follow this structure:

```json
{
  "success": true,
  "message": "Request successful",
  "data": {}
}
```

## Error Format

```json
{
  "success": false,
  "message": "Error message",
  "data": null
}
```

## Pagination

Use query parameters:

* `page`
* `limit`

Example:

`GET /api/users?page=1&limit=5`

## Filtering

Filter users by name:

`GET /api/users?name=John`

## Architecture

Route → Controller → Service → Mock Data → Response
