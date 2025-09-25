import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot,
  serverTimestamp 
} from 'firebase/firestore';
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from 'firebase/storage';
import { db, storage } from '../firebase';

// Note: Authentication utilities removed since we're not using Firebase Auth

// Firestore utilities
export const firestoreUtils = {
  // Generic CRUD operations
  create: async (collectionName, data) => {
    try {
      const docRef = await addDoc(collection(db, collectionName), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  read: async (collectionName, id) => {
    try {
      const docRef = doc(db, collectionName, id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
      } else {
        return { success: false, error: 'Document not found' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  readAll: async (collectionName, conditions = []) => {
    try {
      let q = collection(db, collectionName);
      
      // Apply conditions if provided
      conditions.forEach(condition => {
        q = query(q, where(condition.field, condition.operator, condition.value));
      });
      
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  update: async (collectionName, id, data) => {
    try {
      const docRef = doc(db, collectionName, id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  delete: async (collectionName, id) => {
    try {
      const docRef = doc(db, collectionName, id);
      await deleteDoc(docRef);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Real-time listeners
  listen: (collectionName, callback, conditions = []) => {
    let q = collection(db, collectionName);
    
    // Apply conditions if provided
    conditions.forEach(condition => {
      q = query(q, where(condition.field, condition.operator, condition.value));
    });
    
    return onSnapshot(q, (querySnapshot) => {
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(data);
    });
  }
};

// Storage utilities
export const storageUtils = {
  // Upload file to Firebase Storage
  uploadFile: async (file, path) => {
    try {
      const storageRef = ref(storage, path);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return { success: true, url: downloadURL };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Delete file from Firebase Storage
  deleteFile: async (path) => {
    try {
      const fileRef = ref(storage, path);
      await deleteObject(fileRef);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// Farming-specific utilities
export const farmingUtils = {
  // Get farm data for a user
  getFarmData: async (userId) => {
    return await firestoreUtils.readAll('farms', [
      { field: 'userId', operator: '==', value: userId }
    ]);
  },

  // Get tasks for a farm
  getFarmTasks: async (farmId, status = 'all') => {
    const conditions = [{ field: 'farmId', operator: '==', value: farmId }];
    if (status !== 'all') {
      conditions.push({ field: 'status', operator: '==', value: status });
    }
    return await firestoreUtils.readAll('tasks', conditions);
  },

  // Get crop data
  getCrops: async (farmId) => {
    return await firestoreUtils.readAll('crops', [
      { field: 'farmId', operator: '==', value: farmId }
    ]);
  },

  // Get weather data
  getWeatherData: async (location) => {
    return await firestoreUtils.readAll('weather', [
      { field: 'location', operator: '==', value: location }
    ]);
  },

  // Create a new task
  createTask: async (taskData) => {
    return await firestoreUtils.create('tasks', taskData);
  },

  // Update task status
  updateTaskStatus: async (taskId, status) => {
    return await firestoreUtils.update('tasks', taskId, { status });
  },

  // Get farm statistics
  getFarmStats: async (farmId) => {
    const tasks = await farmingUtils.getFarmTasks(farmId);
    const crops = await farmingUtils.getCrops(farmId);
    
    if (!tasks.success || !crops.success) {
      return { success: false, error: 'Failed to fetch data' };
    }

    const stats = {
      totalTasks: tasks.data.length,
      completedTasks: tasks.data.filter(task => task.status === 'completed').length,
      pendingTasks: tasks.data.filter(task => task.status === 'pending').length,
      overdueTasks: tasks.data.filter(task => 
        task.status === 'pending' && new Date(task.dueDate) < new Date()
      ).length,
      activeCrops: crops.data.filter(crop => crop.status === 'active').length,
      totalCrops: crops.data.length
    };

    return { success: true, data: stats };
  }
};

// Export all utilities
export default {
  firestoreUtils,
  storageUtils,
  farmingUtils
};
