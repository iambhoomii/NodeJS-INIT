# Database Design

## Database

* PostgreSQL
* Prisma ORM

## Entity

### User

| Field     | Type     | Constraint                  |
| --------- | -------- | --------------------------- |
| id        | Integer  | Primary Key, Auto Increment |
| name      | String   | NOT NULL                    |
| email     | String   | UNIQUE, NOT NULL            |
| createdAt | DateTime | Default Current Timestamp   |

## Normalization

The schema follows Third Normal Form (3NF). Each user record stores only user-related information without redundant or repeating data.

## Index

An index is created on the `name` field to improve search performance.

## Migration

Database schema changes are version-controlled using Prisma Migrations.
