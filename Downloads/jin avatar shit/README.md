# Character Pipeline

A React application that uses OpenAI's `gpt-image-1` model to generate character images from descriptions, which can then potentially be used with tools like Hyper3D Rodin to create 3D models.

## Features

- Generate character images from text descriptions using OpenAI's `gpt-image-1` API
- **NEW: Batch Processing** - Queue multiple characters with unique prompts and process them all at once
- Modern UI with NextUI components and Tailwind CSS
- Import/Export queue functionality for saving and sharing character batches
- Individual character editing and retry on errors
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

### Single Character Generation
1.  Enter character name and detailed description.
2.  Click "Generate Character Image" to create a visual representation using the OpenAI API.
3.  Once the image is generated, you can download it.
4.  (Placeholder) To use with Hyper3D Rodin in Blender:
    - Enable Hyper3D Rodin in Blender's sidebar.
    - Use the downloaded image as input for the 3D model generation.

### Batch Processing (NEW!)
1.  Click "Character Queue" to open the batch processing panel.
2.  Add multiple characters to the queue, each with their own unique name and description.
3.  Select specific characters or process all at once.
4.  Monitor progress as images are generated concurrently (up to 3 at a time to respect API limits).
5.  Export your queue to save it for later or share with others.
6.  Import a pre-made queue (try the sample at `/public/sample-character-queue.json`).

### Batch Processing Features
- **Concurrent Processing**: Generates up to 3 images simultaneously for faster batch completion
- **Error Handling**: Failed generations can be retried individually
- **Queue Persistence**: Your queue is automatically saved to browser storage
- **Import/Export**: Save and load character queues as JSON files
- **Individual Editing**: Edit character details before processing
- **Progress Tracking**: Real-time status updates for each character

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

## Design System

The application features a cohesive, modern design system with:

### Visual Design
- **Glassmorphism Effects**: Frosted glass UI elements with backdrop blur
- **Gradient Accents**: Smooth color transitions using a consistent palette
- **Animated Background**: Dynamic cosmic theme with floating nebulas and twinkling stars
- **Smooth Transitions**: Carefully crafted animations for all interactive elements

### Design Tokens
- **Color System**: Organized color palette with primary, secondary, and semantic colors
- **Typography Scale**: Consistent font sizes and weights throughout
- **Spacing System**: Harmonious spacing using a mathematical scale
- **Shadow System**: Layered shadows for depth and hierarchy

### User Experience
- **Responsive Design**: Optimized layouts for desktop, tablet, and mobile
- **Accessibility**: High contrast ratios, focus indicators, and keyboard navigation
- **Loading States**: Smooth skeleton screens and progress indicators
- **Error Handling**: Clear, actionable error messages with visual feedback

### Performance
- **Optimized Animations**: GPU-accelerated transforms and will-change hints
- **Efficient Selectors**: Minimal CSS specificity for faster rendering
- **Custom Properties**: CSS variables for dynamic theming
- **Smooth Scrolling**: Native smooth scroll with fallbacks 