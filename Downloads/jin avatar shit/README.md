# Character Pipeline

A React application that uses OpenAI's `gpt-image-1` model to generate character images from descriptions, which can then potentially be used with tools like Hyper3D Rodin to create 3D models.

## Features

- Generate character images from text descriptions using OpenAI's `gpt-image-1` API
- Modern UI with NextUI components and Tailwind CSS
- Placeholder instructions for using the image with Hyper3D Rodin 3D model generation

## Setup

1.  Clone this repository
2.  Install dependencies:
    ```powershell
    npm install
    # or yarn install / pnpm install
    ```
3.  Create a `.env` file in the root directory with your OpenAI API key:
    ```
    VITE_OPENAI_API_KEY=your_openai_api_key_here
    ```
4.  Start the development server:
    ```powershell
    npm run dev
    ```

## Image Generation

The application uses OpenAI's `gpt-image-1` model for character image generation via their API. The generated images can serve as references for creating 3D models, for example, with Blender add-ons like Hyper3D Rodin.

**Important Security Note:** This application initializes the OpenAI client directly in the frontend using an environment variable prefixed with `VITE_`. This is generally **insecure for production environments** as it exposes your API key in the client-side bundle. For a production application, you should implement a backend endpoint (e.g., a serverless function) that securely handles the API key and makes the calls to the OpenAI API on behalf of the client.

## Usage

1.  Enter character name and detailed description.
2.  Click "Generate Character Image" to create a visual representation using the OpenAI API.
3.  Once the image is generated, you can download it.
4.  (Placeholder) To use with Hyper3D Rodin in Blender:
    - Enable Hyper3D Rodin in Blender's sidebar.
    - Use the downloaded image as input for the 3D model generation.

## Requirements

- Node.js 18+
- OpenAI API key (ensure your account has sufficient credits/quota)
- (Optional) Blender with Hyper3D Rodin integration for the 3D model generation step

## Technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- NextUI
- OpenAI API 