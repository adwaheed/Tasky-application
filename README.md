# Tasky - Task Management Application

## What is Tasky?

Tasky is a user-friendly task management application designed to help individuals and teams organize their work efficiently. Whether you're managing personal tasks or collaborating with a team, Tasky provides an intuitive platform to create, assign, and track tasks from start to finish.

## How It Works

### Getting Started

1. **Sign Up**: Create your account by providing your name, email, and password
2. **Verify Your Account**: Enter the one-time password (OTP) sent to your email
3. **Log In**: Access your dashboard using your email and password

### Main Features

#### Creating Tasks
- Click the "Create Task" button on your dashboard
- Enter a title for your task
- Select a team member to assign the task to
- Submit the task, and it's ready to be tracked!

#### Managing Tasks
- **View Tasks**: See all tasks assigned to you or created by you
- **Update Status**: Change task status from "Pending" to "In Progress" to "Completed" as work progresses
- **Delete Tasks**: Remove tasks that are no longer needed (Admin only)

#### Profile Management
- Upload and update your profile picture (stored securely in Cloudinary)
- Change your display name
- Update your personal information
- Customize your account settings

#### Collaboration
- Assign tasks to team members
- Receive notifications when tasks are assigned to you
- Get updates when the status of your tasks changes
- See who created each task and when it was last updated

### User Roles

#### Admin Role
- View all tasks across the entire system
- Create, update, and delete any task
- Assign tasks to any user
- Access to complete task management capabilities

#### Regular User Role
- View only tasks assigned to you or created by you
- Create new tasks and assign them to team members
- Update the status of your tasks
- Cannot delete tasks (even ones you created)

## User Flow

1. **Landing Page**: Learn about Tasky's features and benefits
2. **Sign Up/Login**: Create an account or sign in to your existing account
3. **Dashboard**: View all your tasks and their current status
4. **Task Management**: Create new tasks, update task status, or delete tasks (if you're an admin)
5. **Profile**: Update your personal information and preferences

## Benefits

- **Stay Organized**: Keep track of all your tasks in one place
- **Improve Productivity**: Clearly see what needs to be done and prioritize accordingly
- **Enhance Collaboration**: Easily assign tasks and monitor progress across your team
- **Real-Time Updates**: Get instant notifications about task changes
- **User-Friendly Interface**: Navigate the application with ease, even if you're not tech-savvy
- **Role-Based Access**: Different permission levels ensure proper task management oversight
- **Personalized Experience**: Customize your profile with your own image and information

## Getting Help

If you need assistance or have questions about using Tasky, please contact our support team at adwaheed1990@gmail.com.

## Technology Stack

### Frontend
- **Next.js**: React framework for building the user interface
- **Redux**: State management for the application
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Shadcn UI**: Component library for modern UI elements
- **Lucide React**: Icon library for beautiful interface icons

### Backend
- **Node.js**: JavaScript runtime for server-side code
- **Express**: Web framework for building the API
- **MongoDB**: NoSQL database for storing application data
- **Mongoose**: Object modeling for MongoDB and Node.js
- **JWT**: JSON Web Tokens for secure authentication

### Key Features Implementation
- **Cloudinary**: Cloud storage for user profile images
- **Nodemailer**: Email service for OTP verification
- **bcrypt**: Password hashing for secure user authentication
- **date-fns**: Date utility library for formatting timestamps

---

Start organizing your tasks better today with Tasky - Your all-in-one task management solution!