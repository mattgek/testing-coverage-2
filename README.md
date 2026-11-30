# testing-code-coverage

Dummy JavaScript project for testing features (coverage, CI, tooling, etc.).

## Scripts

```bash
npm install
npm start            # run the demo entrypoint
npm test             # run Jest tests
npm run test:coverage
```

## Layout

- `src/` — sample modules (`math`, `strings`, `utils`)
- `test/` — Jest unit tests
- `.github/workflows/ci.yml` — CI on push/PR (Node 20 & 22)
