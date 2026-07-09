# Google Cloud Run Separate Deployment Guide

This guide details how to configure Google Cloud Platform (GCP) and GitHub Actions to deploy the **AI Smart Recruitment System** (separated into independent Frontend and Backend services).

---

## 1. Directory Structure Overview

The project is structured into two main directories:
1.  **`frontend/`**: The React/Vite single-page application, containerized using a high-performance Nginx Alpine web server.
2.  **`backend/`**: The Express REST API backend, running on Node.js and containerized to serve JSON endpoints.

---

## 2. GCP Initial Setup

Follow these steps to prepare your GCP project:

### A. Create or Select a GCP Project
1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project and note down your **Project ID** (e.g., `ai-recruitment-portal-412345`).

### B. Enable APIs
Enable the required cloud service APIs in your project:
1. Open the [API Library Console](https://console.cloud.google.com/apis/library).
2. Search for and **Enable** the following APIs:
   *   **Cloud Run API** (`run.googleapis.com`)
   *   **Artifact Registry API** (`artifactregistry.googleapis.com`)
   *   **Cloud Build API** (`cloudbuild.googleapis.com`)

---

## 3. Create the Deployment Service Account

1. Go to **IAM & Admin > Service Accounts** in the GCP Console.
2. Click **Create Service Account**.
3. Name your Service Account (e.g., `github-actions-deployer`) and click **Create and Continue**.
4. Grant the Service Account the following roles:
   *   **Artifact Registry Writer** (To build and push Docker images)
   *   **Cloud Run Developer** (To create and update Cloud Run services)
   *   **Service Account User** (To execute the services under the default runtime service account)
5. Click **Done**.
6. Select your Service Account, open the **Keys** tab, click **Add Key > Create New Key**, choose **JSON**, and click **Create**.
7. Keep the downloaded JSON key file secure. **Do not commit it to GitHub.**

---

## 4. Configure GitHub Secrets

Add the credentials as Secrets in your GitHub repository:

1. Open your repository on GitHub.
2. Go to **Settings > Secrets and variables > Actions**.
3. Click **New repository secret** and add:

| Secret Name | Description / Value |
| :--- | :--- |
| `GCP_PROJECT_ID` | Your Google Cloud Project ID. |
| `GCP_SA_KEY` | Paste the **entire content** of the Service Account JSON key file. |

---

## 5. Automated Pipeline Flow

The GitHub Actions workflow at `.github/workflows/deploy.yml` is set to run automatically on any push to the `main` branch:

1.  **Job 1 (`deploy-backend`)**: Builds and deploys the backend server container to Google Cloud Run as `smart-recruitment-backend`. Once deployed, it captures the live backend Service URL.
2.  **Job 2 (`deploy-frontend`)**: Reads the live backend URL and injects it as a build argument (`VITE_API_URL`). It then compiles the frontend assets, bakes them into the Nginx container, and deploys it to Cloud Run as `smart-recruitment-frontend`.

---

## 6. Running Locally in the Decoupled Setup

We have set up root-level helper scripts to make local development easy in this split folder layout.

### A. One-time Setup
Install dependencies for both the frontend and backend in one command:
```bash
npm run install-all
```

### B. Run the Frontend (Vite with HMR)
Runs the development server on `http://localhost:5173`. Frontend requests to `/api/v1` are proxied locally to port 5000:
```bash
npm run dev-frontend
```

### C. Run the Backend (Express API)
Starts the backend Express server locally on port 5000:
```bash
npm run dev-backend
```

---

## 7. Architectural Notes (Persistence & CORS)
*   **CORS**: Since the frontend and backend run on different domain names (separate Cloud Run URLs), the backend Express server has cross-origin resource sharing (CORS) enabled to seamlessly allow requests from the frontend service.
*   **Stateful data**: The database seeds itself using the `backend/candidates-seed.js` data file. However, because Cloud Run instances are ephemeral, any updates, new candidates, or uploaded resume files created during runtime are temporary. For persistent storage in production, plug a managed SQL/NoSQL database and Google Cloud Storage (GCS) buckets into the backend.
