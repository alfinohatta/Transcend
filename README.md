# Transcend3D - Next.js Landing Page

This project is a modern, single-page landing website for **Transcend3D**, a conceptual studio specializing in hyper-realistic 3D digital art. The application is built with Next.js and styled using Tailwind CSS and ShadCN UI components.

## Project Structure

The project follows the standard Next.js App Router structure.

```
/
├── public/                 # Static assets
├── src/
│   ├── app/                # Main application source
│   │   ├── globals.css     # Global CSS styles and theme variables
│   │   ├── layout.tsx      # Root layout for the application
│   │   └── page.tsx        # The main entry point and landing page
│   ├── components/         # Reusable React components
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   ├── sections/       # Components for each section of the landing page
│   │   ├── ui/             # ShadCN UI components
│   │   └── logo.tsx        # Logo component
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
├── .env                    # Environment variables (empty by default)
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
└── README.md               # This file
```

## Tools & Frameworks

- **[Next.js](https://nextjs.org/)**: A React framework for building server-side rendered and static web applications.
- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that compiles to plain JavaScript.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[ShadCN/UI](https://ui.shadcn.com/)**: A collection of re-usable components built using Radix UI and Tailwind CSS.
- **[Lucide React](https://lucide.dev/)**: A beautiful and consistent icon library.

## Getting Started

Follow these instructions to set up and run the project on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/en/) (v20 or later) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation

1.  **Clone the repository** (or download the source code).
2.  **Navigate to the project directory**:
    ```bash
    cd <project-folder>
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running the Project Locally

Once the dependencies are installed, you can run the development server:

```bash
npm run dev
```

This will start the application in development mode, typically on `http://localhost:9002`. You can open this URL in your browser to see the running application. The page will auto-update as you make edits to the code.
