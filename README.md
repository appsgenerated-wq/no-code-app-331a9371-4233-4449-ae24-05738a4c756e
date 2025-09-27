# Newton vs. Lagrange App

This is a React application powered by a Manifest backend. It serves as a platform for users to compare, discuss, and vote on the scientific contributions of Isaac Newton and Joseph-Louis Lagrange.

## Features

- **User Authentication**: Users can sign up and log in to participate.
- **Argument Posting**: Authenticated users can post arguments in favor of either Newton or Lagrange.
- **Voting System**: Users can upvote arguments they find compelling.
- **Dynamic Content**: View arguments sorted by popularity for each figure.
- **Admin Panel**: A built-in admin interface to manage users, figures, and arguments.

## Getting Started

### Prerequisites

- Node.js and npm
- A running Manifest backend instance.

### Frontend Setup

1. **Clone the repository** (or use the generated files).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

### Backend Setup

This application is designed to work with a Manifest backend. The `manifest.yml` file defines the required data structure.

- The backend provides an automatic Admin Panel.
- Access it at `{your_backend_url}/admin`.
- Default credentials: `admin@manifest.build` / `admin`.
- From the admin panel, you should create two 'Figure' entries: one for Isaac Newton and one for Joseph-Louis Lagrange. You can also upload their portraits.