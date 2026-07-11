# Design Decisions

## Database

PostgreSQL was selected as the relational database because it provides strong support for constraints, indexing, and data integrity.

## ORM

Prisma ORM is used to define the schema and manage versioned database migrations.

## Normalization

The schema follows Third Normal Form (3NF). User information is stored in a single table without redundant data.

## Constraints

* Primary Key on `id`
* Unique constraint on `email`
* NOT NULL for required fields

## Index

An index on the `name` column improves search performance.

## Migration Strategy

All schema changes are managed using Prisma Migrations to maintain version control and reproducibility.
