# Postman Testing

The following API endpoints were tested successfully using Postman:

* GET /api/users
* GET /api/users/:id
* POST /api/users
* PUT /api/users/:id
* DELETE /api/users/:id

Additional tests performed:

* Invalid POST request (missing required fields)
* Pagination using `page` and `limit`
* Filtering using `name`
