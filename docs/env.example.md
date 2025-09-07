# Environment Variables (.env)

This project supports configuration via a `.env` file in the project root. The `.env` file allows you to set environment-specific variables without modifying the codebase.

## How to Create a `.env` File

1. In the root of your project, create a file named `.env` (no filename, just the extension).
2. Add key-value pairs for each environment variable, one per line, in the format:
   ```
   VARIABLE_NAME=value
   ```

## Supported Environment Variables

Below are the environment variables recognized by this project:

| Variable         | Description                                      | Default Value         |
|------------------|--------------------------------------------------|----------------------|
| SERVER_PORT      | The port the main server listens on              | 3000                 |
| API_BASE_URL     | The base URL for the API                         | http://localhost     |
| API_PORT         | The port for the API                             | 3001                 |
| HTTP_TIMEOUT     | HTTP client timeout in milliseconds              | 3000                 |

### Example `.env` file

```
SERVER_PORT=3000
API_BASE_URL=http://localhost
API_PORT=3001
HTTP_TIMEOUT=3000
```

You can adjust these values as needed for your local or production environment.

## Usage

- The application will automatically load variables from `.env` if present (using the `dotenv` package).
- Any variable not set in `.env` will fall back to its default value as shown above.
