# Wanderlust - Travel Booking Platform

Wanderlust is a full-stack travel booking platform built with the MERN stack (MongoDB, Express.js, React, Node.js) that allows users to explore destinations, book travel packages, and manage their itineraries.

## Features

### User Features
- User registration and authentication
- Browse and search travel destinations
- Book travel packages
- View booking history
- User profile management
- Payment processing integration

### Admin Features
- **User Management**: Admin can view, edit, disable/enable user accounts, and manage user roles
- **Destination Management**: Full CRUD operations for travel destinations
- **Booking Management**: View, update, and manage all bookings across the platform
- **Content Management**: Manage travel packages, promotions, and featured destinations
- **Analytics Dashboard**: View platform statistics and performance metrics

## Technology Stack

- **Frontend**: React, Context API, CSS3, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer for image handling
- **Payment Integration**: Stripe (or similar payment gateway)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Raj-Singh-3/tours-website
cd wanderlust
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Environment Setup:
   - Create a `.env` file in the backend directory
   - Add your environment variables:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```

5. Start the development servers:
   - Backend (from backend directory): `npm run dev`
   - Frontend (from frontend directory): `npm start`

## Project Structure

```
wanderlust/
├── backend/
│   ├── models/
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   └── package.json
└── README.md
```

## Available Scripts

### Backend
- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon

### Frontend
- `npm start` - Start the development server
- `npm build` - Build for production
- `npm test` - Run tests

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
