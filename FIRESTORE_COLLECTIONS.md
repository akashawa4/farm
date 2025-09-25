# Firestore Collections Structure

This document outlines the Firestore collections and their structure for the Farming Companion App.

## 📊 Collections Overview

### 1. `userProfiles` Collection
Stores complete user profile and onboarding data.

**Document ID**: `{userId}` (same as Firebase Auth UID)

```javascript
{
  // Farmer Profile Data
  farmerProfile: {
    name: "John Doe",
    location: "malayaaram",
    district: "Idukki",
    language: "en"
  },
  
  // Farm Details Data
  farmDetails: {
    farmName: "My Family Farm",
    area: 2.5,
    areaUnit: "acres",
    soilType: "loamy",
    soilNotes: "Recently fertilized, good drainage",
    irrigationAvailable: true,
    irrigationType: "drip",
    sunlightExposure: "full_sun"
  },
  
  // Crop Selection Data
  cropSelection: {
    selectedCrop: {
      id: "green-gram",
      name: "Green Gram",
      local_name: "Cherupayar",
      category: "pulses",
      description: "A nutritious pulse crop...",
      growing_days: 90
    },
    targetQuantity: 100,
    quantityUnit: "kg"
  },
  
  // Metadata
  onboardingCompleted: true,
  onboardingCompletedAt: timestamp,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 2. `farms` Collection
Stores individual farm information.

**Document ID**: Auto-generated

```javascript
{
  userId: "user_uid",
  name: "My Family Farm",
  location: "malayaaram",
  district: "Idukki",
  area: 2.5,
  areaUnit: "acres",
  soilType: "loamy",
  soilNotes: "Recently fertilized, good drainage",
  irrigationAvailable: true,
  irrigationType: "drip",
  sunlightExposure: "full_sun",
  status: "active", // active, inactive, archived
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 3. `crops` Collection
Stores crop information for each farm.

**Document ID**: Auto-generated

```javascript
{
  farmId: "farm_document_id",
  userId: "user_uid",
  cropId: "green-gram", // Reference to crop data
  cropName: "Green Gram",
  localName: "Cherupayar",
  category: "pulses",
  description: "A nutritious pulse crop...",
  growingDays: 90,
  targetQuantity: 100,
  quantityUnit: "kg",
  status: "planned", // planned, planted, growing, harvested, failed
  plantingDate: null,
  expectedHarvest: null,
  actualHarvest: null,
  notes: "",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 4. `tasks` Collection
Stores farm tasks and activities.

**Document ID**: Auto-generated

```javascript
{
  farmId: "farm_document_id",
  userId: "user_uid",
  cropId: "green-gram",
  title: "Prepare soil for planting",
  description: "Prepare the soil for Green Gram planting...",
  priority: 5, // 1-5 scale
  status: "pending", // pending, in_progress, completed, cancelled
  dueDate: timestamp,
  estimatedDuration: 120, // minutes
  category: "preparation", // preparation, planting, maintenance, harvest, etc.
  completedAt: null,
  notes: "",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 5. `weather` Collection
Stores weather data and recommendations.

**Document ID**: Auto-generated

```javascript
{
  location: "Malayaaram, Idukki",
  date: timestamp,
  temperature: 28,
  humidity: 75,
  condition: "Partly Cloudy",
  recommendation: "Good conditions for outdoor work",
  windSpeed: 5,
  rainfall: 0,
  createdAt: timestamp
}
```

### 6. `notifications` Collection
Stores user notifications and alerts.

**Document ID**: Auto-generated

```javascript
{
  userId: "user_uid",
  type: "task_reminder", // task_reminder, weather_alert, harvest_ready, etc.
  title: "Task Due Soon",
  message: "Water the green gram plot is due in 2 hours",
  data: {
    taskId: "task_document_id",
    farmId: "farm_document_id"
  },
  read: false,
  priority: "medium", // low, medium, high, urgent
  scheduledFor: timestamp,
  createdAt: timestamp
}
```

### 7. `farmStats` Collection
Stores aggregated farm statistics.

**Document ID**: `{farmId}`

```javascript
{
  farmId: "farm_document_id",
  userId: "user_uid",
  totalTasks: 15,
  completedTasks: 12,
  pendingTasks: 3,
  overdueTasks: 0,
  activeCrops: 2,
  totalCrops: 3,
  farmHealthScore: 85,
  lastUpdated: timestamp,
  createdAt: timestamp
}
```

## 🔐 Security Rules

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own profile
    match /userProfiles/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can only access their own farms
    match /farms/{farmId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Users can only access crops from their farms
    match /crops/{cropId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Users can only access tasks from their farms
    match /tasks/{taskId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Weather data is readable by all authenticated users
    match /weather/{weatherId} {
      allow read: if request.auth != null;
      allow write: if false; // Only server can write weather data
    }
    
    // Users can only access their own notifications
    match /notifications/{notificationId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Users can only access stats from their farms
    match /farmStats/{farmId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
```

## 📱 Data Flow

### Onboarding Process
1. User signs up/signs in
2. Completes farmer profile step
3. Completes farm details step
4. Completes crop selection step
5. All data is saved to `userProfiles` collection
6. Farm data is saved to `farms` collection
7. Crop data is saved to `crops` collection
8. Initial tasks are created in `tasks` collection

### Daily Operations
1. User views dashboard with real-time data
2. Tasks are updated as completed
3. Weather data is fetched and stored
4. Notifications are created for reminders
5. Farm stats are updated automatically

## 🔄 Real-time Updates

The app uses Firestore's real-time listeners to:
- Update task lists when tasks are completed
- Show live weather data
- Display notifications as they arrive
- Update farm statistics automatically

## 📊 Data Validation

All data is validated on the client side before saving:
- Required fields are checked
- Data types are validated
- Business rules are enforced
- Error messages are displayed to users

## 🚀 Performance Optimization

- Use Firestore indexes for efficient queries
- Implement pagination for large datasets
- Cache frequently accessed data
- Use offline persistence for better UX
- Optimize image uploads to Firebase Storage
