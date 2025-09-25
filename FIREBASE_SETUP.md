# Firebase Setup Guide for Farming Companion App

This guide explains how to set up and use Firebase in your farming companion application.

## 📁 Files Created

### 1. `src/firebase.js`
Main Firebase configuration file that initializes Firebase services:
- **Authentication** (auth)
- **Firestore Database** (db)
- **Storage** (storage)
- **Analytics** (analytics)
- **Functions** (functions)

### 2. `src/utils/firebaseUtils.js`
Utility functions for common Firebase operations:
- **Authentication utilities** (sign in, sign up, sign out)
- **Firestore CRUD operations** (create, read, update, delete)
- **Storage utilities** (file upload/download)
- **Farming-specific utilities** (farm data, tasks, crops, stats)

### 3. `src/context/FirebaseContext.tsx`
React context provider for managing Firebase state throughout the app:
- User authentication state
- Farm data management
- Real-time data synchronization
- Loading states

### 4. `src/components/auth/AuthForm.tsx`
Authentication component with sign in/sign up functionality.

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install firebase
```

### 2. Firebase Console Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing project
3. Enable the following services:
   - **Authentication** (Email/Password)
   - **Firestore Database**
   - **Storage**
   - **Analytics** (optional)

### 3. Firestore Database Rules
Set up your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Farm data
    match /farms/{farmId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Tasks
    match /tasks/{taskId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Crops
    match /crops/{cropId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
```

### 4. Storage Rules
Set up your Storage security rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 📊 Database Schema

### Collections Structure

#### 1. `farms` Collection
```javascript
{
  id: "farm_id",
  userId: "user_id",
  name: "Farm Name",
  location: "City, State",
  size: "2.5 acres",
  soilType: "Loamy soil",
  activeCrops: ["Green Gram", "Banana"],
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### 2. `tasks` Collection
```javascript
{
  id: "task_id",
  farmId: "farm_id",
  userId: "user_id",
  title: "Water the green gram plot",
  description: "Apply 20L water per square meter",
  priority: 5, // 1-5 scale
  status: "pending", // pending, completed, overdue
  dueDate: timestamp,
  estimatedDuration: 30, // minutes
  cropId: "crop_id",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### 3. `crops` Collection
```javascript
{
  id: "crop_id",
  farmId: "farm_id",
  userId: "user_id",
  name: "Green Gram",
  variety: "Pusa 9072",
  plantingDate: timestamp,
  expectedHarvest: timestamp,
  status: "active", // active, harvested, failed
  area: "1.2 acres",
  notes: "Additional notes",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### 4. `weather` Collection
```javascript
{
  id: "weather_id",
  location: "Malayaaram, Idukki",
  date: timestamp,
  temperature: 28,
  humidity: 75,
  condition: "Partly Cloudy",
  recommendation: "Good conditions for outdoor work",
  createdAt: timestamp
}
```

## 🔧 Usage Examples

### 1. Using Firebase Context
```tsx
import { useFirebase } from './context/FirebaseContext';

function MyComponent() {
  const { user, tasks, stats, refreshData } = useFirebase();
  
  if (!user) {
    return <AuthForm />;
  }
  
  return (
    <div>
      <h1>Welcome, {user.email}!</h1>
      <p>Tasks: {tasks?.length || 0}</p>
      <button onClick={refreshData}>Refresh Data</button>
    </div>
  );
}
```

### 2. Creating a New Task
```tsx
import { farmingUtils } from './utils/firebaseUtils';

const createTask = async () => {
  const taskData = {
    farmId: 'farm_id',
    userId: 'user_id',
    title: 'Water the plants',
    description: 'Water all plants in section A',
    priority: 3,
    status: 'pending',
    dueDate: new Date(),
    estimatedDuration: 30
  };
  
  const result = await farmingUtils.createTask(taskData);
  if (result.success) {
    console.log('Task created:', result.id);
  }
};
```

### 3. Real-time Data Listening
```tsx
import { firestoreUtils } from './utils/firebaseUtils';

const listenToTasks = () => {
  const unsubscribe = firestoreUtils.listen(
    'tasks',
    (tasks) => {
      console.log('Tasks updated:', tasks);
      setTasks(tasks);
    },
    [{ field: 'userId', operator: '==', value: currentUserId }]
  );
  
  // Cleanup listener
  return unsubscribe;
};
```

## 🔐 Security Best Practices

1. **Always validate user authentication** before allowing data access
2. **Use Firestore security rules** to protect data
3. **Validate input data** on both client and server side
4. **Use proper error handling** for all Firebase operations
5. **Implement rate limiting** for sensitive operations

## 📱 Mobile Considerations

- **Offline support**: Firestore provides offline persistence
- **Data synchronization**: Changes sync automatically when online
- **Image optimization**: Compress images before uploading to Storage
- **Caching**: Use Firestore caching for better performance

## 🚨 Error Handling

All utility functions return a consistent format:
```javascript
{
  success: boolean,
  data?: any,
  error?: string
}
```

Always check the `success` property before using the data.

## 🔄 Next Steps

1. **Set up Firestore collections** with sample data
2. **Configure authentication** in Firebase Console
3. **Test the authentication flow** with the AuthForm component
4. **Implement data persistence** in your existing components
5. **Add real-time updates** for tasks and farm data

## 📞 Support

For Firebase-specific issues, refer to:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
