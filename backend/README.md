# Carbon Footprint Tracker Backend

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the backend directory with the following variables:

```env
MONGO_URI=mongodb://localhost:27017/carbon_tracker
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
```

### 3. Start MongoDB
Make sure MongoDB is running on your system:
- Windows: MongoDB should start automatically if installed as a service
- Mac/Linux: `sudo mongod` or `brew services start mongodb-community`

### 4. Run the Server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Activities
- `POST /api/activities` - Create new activity (requires auth)
- `GET /api/activities` - Get user activities (requires auth)

### Achievements
- `GET /api/achievements` - Get user achievements (requires auth)

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- bcryptjs for password hashing
