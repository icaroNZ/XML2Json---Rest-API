# Developing with VS Code and Docker

You can use Visual Studio Code together with Docker to streamline development, debugging, and testing for this project. Below are step-by-step instructions to get started:

## Prerequisites

- [Visual Studio Code](https://code.visualstudio.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [VS Code Docker Extension](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-docker)

## 1. Open the Project in VS Code

Open the project folder (`XML2Json - Rest API`) in VS Code.

## 2. Build and Run with Docker Compose

You can use the built-in VS Code Docker extension or the integrated terminal:

- **Using VS Code Docker Extension:**
  1. Open the Docker extension sidebar in VS Code.
  2. Under "Containers" or "Compose", locate your project.
  3. Right-click `docker-compose.yml` and select **Compose Up** to build and start the services.

- **Using Terminal:**
  ```sh
  docker-compose up --build
  ```

## 3. Debugging with VS Code

1. Ensure the service is running in Docker (see above).
2. Open the Run and Debug panel in VS Code (`Ctrl+Shift+D`).
3. If you have a `.vscode/launch.json` configured for Node.js debugging, you can attach to the running container:
   - Click **Add Configuration...** and select **Docker: Attach to Node** if not already present.
   - Start debugging to set breakpoints and inspect code running inside the container.
4. Alternatively, you can use the VS Code Docker extension to right-click the running container and select **Attach Visual Studio Code** for a full remote development experience.

## 4. Hot Reloading

The project uses `nodemon` for development. When running in development mode, code changes will automatically reload the server. Ensure your `docker-compose.yml` mounts the source code as a volume for this to work.

## 5. Running Tests in Docker

You can run tests inside the container using the VS Code terminal or Docker extension:
```sh
docker-compose exec app npm test
```

## 6. Managing Containers

- Use the Docker extension to start, stop, restart, or view logs for your containers directly from VS Code.
- You can also use the built-in terminal for Docker CLI commands.

## 7. Troubleshooting

- If you encounter issues with file syncing or breakpoints not being hit, ensure your volumes are correctly mapped and the container is started in development mode.
- Check the VS Code Output and Problems panels for additional information.

For more details, see the [VS Code Docker documentation](https://code.visualstudio.com/docs/containers/overview).
