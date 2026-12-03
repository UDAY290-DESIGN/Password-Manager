# 🔐 KeyNest – Password Manager

KeyNest is a password manager application built using Next.js, Express.js, Node.js, and MongoDB. It allows users to save and manage their passwords using a locally hosted MongoDB database.

## 🚀 Installation & Setup Guide

Follow these steps to download, install, and run KeyNest on your local machine.

### 1. Download the Project

1. Open the KeyNest GitHub repository.
2. Click the **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file into your preferred folder.
5. Open the extracted project folder in Visual Studio Code.

Alternatively, clone the repository:

```bash
https://github.com/UDAY290-DESIGN/Password-Manager
```

### 2. Install MongoDB

1. Download and install [MongoDB Compass](https://www.mongodb.com/products/tools/compass).
2. Install [MongoDB Community Server](https://www.mongodb.com/try/download/community) as well.
3. Make sure the MongoDB server is running on your local machine.

**Note:** MongoDB Compass is used to view and manage your database, while MongoDB Community Server runs the actual database.

### 3. Start the Backend

1. Open the VS Code terminal.
2. Navigate to the backend folder:

```bash
cd backend
```

3. Install the backend dependencies:

```bash
npm install
```

4. Create a `.env` file inside the backend folder and configure your local MongoDB connection:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/
```

Use the environment variable name expected by your backend code.

5. Start the backend server:

```bash
npm run dev
```

### 4. Start the Frontend

1. Open a second terminal in VS Code.
2. Navigate to the frontend folder if your project has a separate frontend directory.
3. Install the dependencies:

```bash
npm install
```

4. Start the frontend application:

```bash
npm run dev
```

### 5. Connect MongoDB Compass

1. Open MongoDB Compass.
2. Enter the following connection string:

```text
mongodb://127.0.0.1:27017
```

3. Click **Connect**.
4. Refresh the database view if necessary.
5. Once KeyNest saves its first record, the `KeyNest` database and its collection should appear in Compass.

### 6. Start Using KeyNest

1
