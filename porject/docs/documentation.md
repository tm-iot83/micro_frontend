## Project Details

### Tech Stack

- React
- TypeScript
- Vite
- Scss
- RTK

## Project Details

This project is a React-based application developed for **IoT83**. It uses **Vite** for build tooling and **TypeScript** for type safety.

### What is RTK?

**RTK** stands for [**Redux Toolkit**](https://redux-toolkit.js.org/). It is the official, opinionated, batteries-included toolset for efficient Redux development. It simplifies Redux by providing utilities like `createSlice`, `createAsyncThunk`, and an easier store configuration.

In this project, RTK will likely be used to manage global state, such as user authentication (Login) and IoT device data.

### ARTIK (Reference)

While **RTK** refers to Redux Toolkit in modern web dev, **ARTIK** refers to the **Samsung ARTIK** IoT platform. Since this is an IoT83 project, ARTIK might be a platform you connect to or manage via this dashboard. In the context of "Login", it might refer to authenticating with the ARTIK cloud or a legacy integration.

### Login Flow

The login flow should be implemented using RTK for state management to track:

- `user`: User profile information.
- `isAuthenticated`: Boolean flag.
- `token`: JWT or Session token.
