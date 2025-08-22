This file will be used to track the work done by Gemini.

## Project Overview

This project consists of a frontend (HTML, CSS, JavaScript) for a website called 'ReCraftly' and a Node.js/Express.js backend with MongoDB for data storage.

## Backend Changes (server/ directory)

### Dependencies
- Added `multer` for handling file uploads.

### Configuration
- `.env`: Configured `PORT` and `MONGODB_URI`.

### Core Application (`src/index.js`)
- Established MongoDB connection.
- Removed static file serving for the `uploads` directory as images are now stored in the database.
- Integrated new API routes for uploads and comments.

### Models (`src/models/`)
- `upload.model.js`:
    - Modified to store image data as a `Buffer` and `contentType`.
    - Added an `author` field to associate uploads with users.
- `comment.model.js`:
    - **New File**: Defined schema for comments, including `text`, `author`, `upload` (reference to `Upload` model), and `createdAt`.

### Middleware (`src/middleware/`)
- `multer.js`:
    - Modified to use `memoryStorage` for `multer`, allowing images to be processed in memory before being saved to the database.

### Controllers (`src/controllers/`)
- `upload.controller.js`:
    - `uploadImage`: Updated to save image `data` (buffer), `contentType`, and `author` to MongoDB.
    - `getUploads`: Fetches all uploaded items.
    - `getUploadsByAuthor`: **New Function**: Fetches uploads filtered by a specific author.
    - `getImage`: Retrieves image data from the database by ID and serves it with the correct `Content-Type`.
- `comment.controller.js`:
    - **New File**:
        - `addComment`: Handles adding new comments to an upload.
        - `getComments`: Fetches all comments for a specific upload.

### Routes (`src/routes/`)
- `upload.route.js`:
    - `POST /upload`: Handles image uploads.
    - `GET /upload`: Fetches all uploads.
    - `GET /upload/author/:authorName`: **New Route**: Fetches uploads by a specific author.
    - `GET /upload/:id`: Retrieves a specific image by its ID.
- `comment.route.js`:
    - **New File**:
        - `POST /comments/:uploadId`: Adds a new comment to a specific upload.
        - `GET /comments/:uploadId`: Fetches all comments for a specific upload.

## Frontend Changes (ReCraftly/ directory)

### Page Updates
- `homepage.html`: Updated navigation bar to include links to new pages.
- `aboutus.html`: Updated navigation bar and implemented a new, consistent footer.
- `login.html`: Updated navigation bar and implemented a new, consistent footer.
- `feedback.html`: Updated navigation bar and implemented a new, consistent footer.
- `SignUp.html`: Updated navigation bar and implemented a new, consistent footer.
- `thankyou.html`: Updated navigation bar and implemented a new, consistent footer.
- `upload.html`:
    - Added an input field for the author's name in the upload form.
    - Corrected form `action` and `enctype`.
    - Updated navigation bar and implemented a new, consistent footer.
- `gallery.html`:
    - Improved UI with a card-based layout for uploaded items.
    - Integrated a comment section for each uploaded item, including a form to add comments and a display area for existing comments.
    - Added "Comments:" text above the comment section.
    - Updated JavaScript to fetch and display comments from the backend.
    - Updated navigation bar and implemented a new, consistent footer.
- `profile.html`:
    - **New File**: Created a user profile page.
    - Displays a placeholder user name.
    - Fetches and displays a list of items uploaded by a specific author using the new backend API.
    - Includes consistent header and footer.

### General Improvements
- **Consistent Navigation**: All HTML pages now feature a unified navigation bar with links to Home, About Us, Gallery, Upload, Feedback, Login, and Profile.
- **Improved Footer**: A new, more comprehensive footer with copyright information, contact details, and social media links has been applied consistently across all pages.

## How to Run the Application

**Prerequisites:**
- Node.js and npm installed.
- MongoDB installed and running.

**Steps:**
1.  **Navigate to the `server` directory in your terminal:**
    ```bash
    cd /Users/yammu/Desktop/ReCraftly/server
    ```
2.  **Install backend dependencies (if you haven't already):**
    ```bash
    npm install
    ```
3.  **Start the backend server:**
    ```bash
    npm start
    ```
    (Ensure your MongoDB instance is running.)
4.  **Open the frontend in your browser:**
    Navigate to `file:///Users/yammu/Desktop/ReCraftly/ReCraftly/homepage.html` (or any other HTML file) in your web browser.

## Next Steps

-   Consider implementing a full user authentication system for more robust user management.
-   Enhance the UI/UX of various pages based on further feedback.
-   Add more features like editing/deleting uploads or comments, search functionality, etc.
