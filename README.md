# bookshelf-api-tests
backend api testing platform demonstrating TypeScript, Postman, Newman, PostgreSQL, Docker, and CI/CD pipelines

# BookShelf API Tests

A backend API testing platform for a book inventory management API. 
Demonstrates end-to-end test automation from Postman collections 
through Newman CLI execution to CI/CD pipeline integration.

## Tech Stack

- **API:** TypeScript, Express, Node.js
- **Database:** PostgreSQL 16
- **Testing:** Postman, Newman, K6, JSON Schema (Ajv)
- **Infrastructure:** Docker, Docker Compose, GCP Cloud Run
- **CI/CD:** GitHub Actions

## Project Structure
```
bookshelf-api-tests/
├── src/                  # TypeScript API source code
│   ├── routes/           # Express route handlers
│   ├── middleware/        # Auth and validation middleware
│   └── db/               # Database connection and queries
├── tests/
│   ├── postman/          # Postman collections and environments
│   │   └── data/         # CSV/JSON files for data-driven tests
│   ├── k6/               # K6 load test scripts
│   └── schemas/          # JSON Schema contract definitions
├── scripts/              # Utility and runner scripts
├── migrations/           # Versioned SQL migration files
├── docs/                 # Test strategy documentation
├── docker-compose.yml    # Local development environment
└── .github/workflows/    # CI/CD pipeline definitions
```

## Setup

*Coming soon — Docker Compose setup will be added in Day 4.*

## Running Tests

*Coming soon — Newman execution will be added in Week 2.*