# TaskFlow - Full-Stack Task Management System

A modern, full-stack task management web application with Admin and User roles, built with Next.js, MongoDB, and Tailwind CSS.

## Features

### Admin Features
- View all user registration requests (pending, approved, rejected)
- Accept or reject user registration requests
- View list of approved users
- Create tasks with title, description, and optional deadline
- Assign tasks to one or multiple approved users

### User Features
- Register with email and password (account remains pending until approved by admin)
- Login only after admin approval
- View all tasks assigned to them
- Update task status (pending, in-progress, completed)

### General Features
- Role-based access control (admin and user)
- Secure JWT-based authentication
- Modern, responsive UI with Tailwind CSS
- Real-time task status updates

## Tech Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)

## Prerequisites

- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd next-dnd
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/taskflow
   JWT_SECRET=your-secret-key-change-this-in-production
   ```

4. **Seed the admin user**
   ```bash
   npm run seed
   ```
   This creates an admin user with:
   - Email: admin@gmail.com
   - Password: 123456

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Admin Login
1. Go to the login page
2. Use credentials:
   - Email: admin@gmail.com
   - Password: 123456
3. You'll be redirected to the Admin Dashboard

### User Registration & Approval
1. New users register at `/register`
2. Account status is set to "pending" by default
3. Admin approves users from the User Management page
4. Approved users can then login

### Task Management
1. Admin creates tasks from the Task Management page
2. Admin assigns tasks to one or multiple approved users
3. Users view their assigned tasks on their dashboard
4. Users update task status as they work on them

## Project Structure

```
next-dnd/
├── app/
│   ├── (auth)/              # Authentication pages
│   │   ├── login/           # Login page
│   │   └── register/        # Registration page
│   ├── admin/               # Admin pages
│   │   ├── layout.tsx       # Admin layout with sidebar
│   │   ├── page.tsx         # Admin dashboard
│   │   ├── users/           # User management
│   │   └── tasks/           # Task management
│   ├── api/                 # API routes
│   │   ├── auth/            # Authentication APIs
│   │   ├── admin/           # Admin APIs
│   │   └── tasks/           # Task APIs
│   ├── components/          # Shared components
│   ├── dashboard/           # User dashboard
│   ├── layout/              # Layout components
│   ├── lib/                 # Utilities
│   ├── models/              # MongoDB models
│   └── services/            # Frontend services
├── scripts/
│   └── seed-admin.ts        # Admin user seed script
├── middleware.ts             # Next.js middleware
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Admin
- `GET /api/admin/users` - Get all users (with optional status filter)
- `PATCH /api/admin/users/[id]/status` - Update user status

### Tasks
- `GET /api/tasks` - Get tasks (filtered by user role)
- `POST /api/tasks` - Create new task (admin only)
- `PATCH /api/tasks/[id]` - Update task status
- `DELETE /api/tasks/[id]` - Delete task (admin only)

## Database Models

### User
- name: String
- email: String (unique)
- password: String
- role: 'user' | 'admin'
- status: 'pending' | 'approved' | 'rejected'
- timestamps: createdAt, updatedAt

### Task
- title: String
- description: String
- assignedTo: [ObjectId] (array of User references)
- assignedBy: ObjectId (User reference)
- status: 'pending' | 'in-progress' | 'completed'
- priority: 'low' | 'medium' | 'high'
- dueDate: Date (optional)
- timestamps: createdAt, updatedAt

## Security Features

- JWT-based authentication
- Password hashing (Note: In production, use bcrypt for password hashing)
- Role-based access control
- Protected API routes
- Middleware for route protection

## Production Considerations

1. **Password Hashing**: Implement bcrypt for password hashing
2. **Input Validation**: Add comprehensive input validation
3. **Error Handling**: Implement global error handling
4. **Rate Limiting**: Add rate limiting to API routes
5. **CORS**: Configure CORS properly
6. **Environment Variables**: Use strong, unique JWT secrets
7. **Database Indexes**: Add indexes for frequently queried fields

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
