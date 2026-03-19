# Contributing

## Branching Strategy

This project uses a feature-branch workflow:

1. `main` is the stable branch. It always reflects a working, 
   tested state.
2. `dev` is the integration branch where features are merged 
   before going to main.
3. Feature branches are created from `dev` and named 
   descriptively:
   - `feature/add-authors-endpoint`
   - `feature/postman-contract-tests`
   - `fix/auth-token-expiry`

## Workflow

1. Create a feature branch from `dev`:
   `git checkout dev && git checkout -b feature/your-feature`
2. Make your changes with clear, imperative commit messages:
   - Good: "Add JSON Schema validation for book endpoints"
   - Bad: "updated stuff"
3. Push your branch and open a Pull Request against `dev`.
4. Review the PR (self-review is fine for solo projects).
5. Squash-merge into `dev`.
6. When `dev` is stable, merge to `main` and tag a release.

## Commit Message Format

Use imperative tense: "Add", "Fix", "Update", "Remove" — 
not "Added", "Fixed", "Updated", "Removed".

## Releases

Releases use semantic versioning:
- v0.1.0 — Initial Docker Compose setup
- v0.2.0 — Test collection with Newman execution
- v1.0.0 — Full CI/CD pipeline with GCP deployment