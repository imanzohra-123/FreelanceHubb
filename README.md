# FreelanceHub – Freelancing Marketplace

A MERN-stack freelancing marketplace that connects clients with freelancers through job listings, freelancer discovery, proposal management, and secure role-based authentication.

## Overview

FreelanceHub is a web-based platform designed to simplify the freelancing process. Clients can create job listings, explore freelancer profiles, and manage proposals. The application also includes currency conversion to support international transactions.

## Features

- **User Authentication:** Secure registration and login using JWT.
- **Role-Based Access:** Separate access for clients and freelancers.
- **Job Management:** Clients can create and manage job listings.
- **Freelancer Discovery:** Browse available freelancer profiles.
- **Proposal Management:** View, accept, and reject proposals.
- **Currency Converter:** Convert between PKR and USD.
- **Image Uploads:** Cloudinary integration for media uploads.
- **Automation Integration:** Backend webhook utility for connecting proposal events with n8n workflows.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| State Management | Redux Toolkit |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JWT |
| Media Storage | Cloudinary |
| Automation | n8n Webhooks |

## Project Structure

```text
FreelanceHub/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/imanzohra-123/FreelanceHubb.git
cd FreelanceHubb
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory using `.env.example` as a reference.

Configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd FreelanceHub/frontend
npm install
npm run dev
```

The frontend will run on the local development URL provided by Vite, usually:

`http://localhost:5173`

## Future Improvements

- Complete freelancer proposal submission workflow.
- Real-time messaging between clients and freelancers.
- Payment gateway integration.
- Enhanced freelancer profiles and ratings.
- Production deployment and performance improvements.

## Author

**Iman Zohra**

Software Engineering Graduate | AI & Full-Stack Developer

- GitHub: https://github.com/imanzohra-123
- Portfolio: https://iman-zohra.vercel.app/
- LinkedIn: https://linkedin.com/in/iman-zohra-4b122a31a/

---

*FreelanceHub – Connecting clients with freelance talent.*





