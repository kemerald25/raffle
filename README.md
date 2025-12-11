# Raffle Rocket

This is a Next.js raffle draw platform built with Firebase.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

### Firebase Setup

This project uses Firebase for data storage.

1.  Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/).
2.  Add a new Web App to your project.
3.  Copy your Firebase configuration object.
4.  Create a `.env.local` file in the root of your project.
5.  Add your Firebase credentials to `.env.local` like this:

    ```
    NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-auth-domain"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-messaging-sender-id"
    NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"
    ```

6.  In your Firebase project, go to **Firestore Database** and create a database. Start in **test mode** for easy setup. This will allow read/write access without authentication rules. For production, you should set up proper security rules.

## How to Use

-   Users can visit the homepage (`/`) to enter the raffle.
-   An admin can visit `/admin` to see the number of entries and draw a winner.
