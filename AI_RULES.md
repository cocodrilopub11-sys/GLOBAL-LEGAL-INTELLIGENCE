# AI Application Rules and Tech Stack Overview

This document outlines the core technologies and best practices for developing and maintaining the Global Legal Intelligence application.

## Tech Stack

The application is built using a modern web development stack, focusing on performance, maintainability, and a rich user experience.

*   **Frontend Framework**: React (version 19.2.0) for building interactive user interfaces.
*   **Language**: TypeScript (version 5.8.2) for type safety and improved code quality.
*   **Build Tool**: Vite (version 6.2.0) for a fast development experience and optimized builds.
*   **Styling**: Tailwind CSS for utility-first styling, ensuring responsive and consistent UI.
*   **AI Integration**: Google Gemini API (`@google/genai`) for conversational AI and image generation.
*   **UI Components**: shadcn/ui and Radix UI for accessible and customizable UI primitives.
*   **Icons**: `lucide-react` for a consistent set of vector icons.
*   **Markdown Rendering**: `marked` library for parsing and rendering Markdown content.
*   **PDF Generation**: `html2pdf.js` for client-side PDF document creation.
*   **State Management**: React's built-in `useState` and `useContext` for local and global state management.

## Library Usage Rules

To maintain consistency and efficiency, please adhere to the following guidelines when choosing and using libraries:

*   **UI Components**:
    *   Always prioritize `shadcn/ui` components for common UI elements (buttons, modals, inputs, etc.).
    *   If a specific component is not available in `shadcn/ui` or requires significant customization, create a new React component using Tailwind CSS for styling. Do not modify `shadcn/ui` source files directly.
    *   Radix UI components are the foundation for `shadcn/ui` and should be used indirectly through `shadcn/ui` or as a base for new custom components when `shadcn/ui` doesn't offer a suitable option.
*   **Icons**: Use icons exclusively from the `lucide-react` library.
*   **Styling**: All styling must be done using Tailwind CSS classes. Avoid inline styles or custom CSS files unless absolutely necessary for very specific, isolated cases (e.g., animations that Tailwind cannot handle easily).
*   **API Interaction**:
    *   For interacting with the Google Gemini API, use the `@google/genai` library as demonstrated in `services/geminiService.ts`.
    *   For any other external API calls, use the native `fetch` API. Avoid adding new HTTP client libraries unless there's a compelling reason (e.g., specific features not available in `fetch`).
*   **Markdown Rendering**: Use the `marked` library for converting Markdown strings to HTML, as seen in `components/Message.tsx`.
*   **PDF Generation**: Use `html2pdf.js` for generating PDF documents from HTML content, as implemented in `components/Message.tsx`.
*   **State Management**: Utilize React's `useState` for component-local state and `useContext` for application-wide or shared state (e.g., `CreditContext`).
*   **Routing**: If routing becomes necessary beyond the current single-page structure, `react-router-dom` should be used, with routes defined in `src/App.tsx`.
*   **File Uploads**: Use standard HTML `<input type="file">` elements for file selection.
*   **New Dependencies**: Before adding any new npm packages, consider if the functionality can be achieved with existing libraries or native browser APIs. If a new dependency is truly needed, it must be approved and documented.