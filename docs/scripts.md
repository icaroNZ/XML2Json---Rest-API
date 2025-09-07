# Project npm Scripts

This document describes all available npm scripts for the XML2Json - Rest API project, including their purpose and usage.

## Application Scripts

- **start**
  
  Starts the application using Node.js.
  ```sh
  npm start
  ```

- **dev**
  
  Starts the application in development mode with `nodemon` for hot reloading.
  ```sh
  npm run dev
  ```

- **test:unit**
  
  Runs all unit tests.
  ```sh
  npm run test:unit
  ```

- **test:e2e**
  
  Runs all end-to-end tests.
  ```sh
  npm run test:e2e
  ```

- **test:contract**
  
  Runs contract tests using Dredd.
  ```sh
  npm run test:contract
  ```

- **test:contract:verbose**
  
  Runs contract tests with Dredd and outputs verbose/spec-style reporting.
  ```sh
  npm run test:contract:verbose
  ```

- **test:load**
  
  Runs load tests using Artillery with the configuration in `test/load/artillery-config.yml`.
  ```sh
  npm run test:load
  ```

- **test:debug**
  
  Runs Mocha tests in debug mode with the Node.js inspector enabled. Useful for debugging tests with breakpoints.
  ```sh
  npm run test:debug
  ```

- **test**
  
  Runs all unit tests (same as `npm run test:unit`).
  ```sh
  npm test
  ```

- **coverage**
  
  Runs tests and generates a code coverage report using c8 and Mocha.
  ```sh
  npm run coverage
  ```

## Linting and Formatting

- **lint**
  
  Runs ESLint to check for code style and quality issues across the project.
  ```sh
  npm run lint
  ```

- **lint:fix**
  
  Runs ESLint and automatically fixes fixable issues.
  ```sh
  npm run lint:fix
  ```

## OpenAPI Documentation

- **openapi:build**
  
  Builds static HTML API documentation from `openapi.yaml` using Redocly and outputs it to `docs/index.html`.
  ```sh
  npm run openapi:build
  ```

- **openapi:serve**
  
  Serves the OpenAPI documentation locally at http://localhost:8080 using Redoc CLI.
  ```sh
  npm run openapi:serve
  ```
