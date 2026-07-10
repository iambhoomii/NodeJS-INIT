# API Architecture

## Resource

The application currently manages a single resource:

* User

### User Fields

* id
* name
* email

## Relationship

At this stage, the API contains a single independent resource. Additional resources and relationships can be added in future phases.

## Layered Architecture

Request
→ Route
→ Controller
→ Service
→ Mock Data
→ Response
