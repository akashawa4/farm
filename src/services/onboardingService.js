import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  serverTimestamp,
  addDoc 
} from 'firebase/firestore';
import { db } from '../firebase';

// Service for handling onboarding data operations
export const onboardingService = {
  // Save complete user profile and farm data
  saveUserProfile: async (userId, profileData) => {
    try {
      const userProfileRef = doc(db, 'userProfiles', userId);
      
      // Prepare the complete profile data
      const completeProfile = {
        // Farmer Profile Data
        farmerProfile: {
          name: profileData.profile?.name || '',
          location: profileData.profile?.location || '',
          district: profileData.profile?.district || '',
          language: profileData.profile?.language || 'en'
        },
        
        // Farm Details Data
        farmDetails: {
          farmName: profileData.farm?.farmName || '',
          area: profileData.farm?.area || 0,
          areaUnit: profileData.farm?.areaUnit || 'acres',
          soilType: profileData.farm?.soilType || '',
          soilNotes: profileData.farm?.soilNotes || '',
          irrigationAvailable: profileData.farm?.irrigationAvailable || false,
          irrigationType: profileData.farm?.irrigationType || '',
          sunlightExposure: profileData.farm?.sunlightExposure || 'full_sun'
        },
        
        // Crop Selection Data
        cropSelection: {
          selectedCrop: profileData.crop?.selectedCrop || null,
          targetQuantity: profileData.crop?.targetQuantity || 0,
          quantityUnit: profileData.crop?.quantityUnit || 'kg'
        },
        
        // Metadata
        onboardingCompleted: true,
        onboardingCompletedAt: serverTimestamp(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      // Save user profile
      await setDoc(userProfileRef, completeProfile, { merge: true });

      // Create farm document
      const farmData = {
        userId: userId,
        name: profileData.farm?.farmName || 'My Farm',
        location: profileData.profile?.location || '',
        district: profileData.profile?.district || '',
        area: profileData.farm?.area || 0,
        areaUnit: profileData.farm?.areaUnit || 'acres',
        soilType: profileData.farm?.soilType || '',
        soilNotes: profileData.farm?.soilNotes || '',
        irrigationAvailable: profileData.farm?.irrigationAvailable || false,
        irrigationType: profileData.farm?.irrigationType || '',
        sunlightExposure: profileData.farm?.sunlightExposure || 'full_sun',
        status: 'active',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const farmRef = await addDoc(collection(db, 'farms'), farmData);

      // Create crop document
      if (profileData.crop?.selectedCrop) {
        const cropData = {
          farmId: farmRef.id,
          userId: userId,
          cropId: profileData.crop.selectedCrop.id,
          cropName: profileData.crop.selectedCrop.name,
          localName: profileData.crop.selectedCrop.local_name || '',
          category: profileData.crop.selectedCrop.category,
          description: profileData.crop.selectedCrop.description,
          growingDays: profileData.crop.selectedCrop.growing_days,
          targetQuantity: profileData.crop.targetQuantity,
          quantityUnit: profileData.crop.quantityUnit,
          status: 'planned',
          plantingDate: null,
          expectedHarvest: null,
          actualHarvest: null,
          notes: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };

        await addDoc(collection(db, 'crops'), cropData);
      }

      // Create initial tasks based on selected crop
      if (profileData.crop?.selectedCrop) {
        await onboardingService.createInitialTasks(farmRef.id, userId, profileData.crop.selectedCrop);
      }

      return {
        success: true,
        data: {
          userProfileId: userId,
          farmId: farmRef.id,
          message: 'Profile created successfully'
        }
      };

    } catch (error) {
      console.error('Error saving user profile:', error);
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Create initial tasks for the selected crop
  createInitialTasks: async (farmId, userId, selectedCrop) => {
    try {
      const initialTasks = [
        {
          farmId: farmId,
          userId: userId,
          cropId: selectedCrop.id,
          title: 'Prepare soil for planting',
          description: `Prepare the soil for ${selectedCrop.name} planting. Remove weeds, till the soil, and add organic matter if needed.`,
          priority: 5,
          status: 'pending',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
          estimatedDuration: 120,
          category: 'preparation',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        },
        {
          farmId: farmId,
          userId: userId,
          cropId: selectedCrop.id,
          title: 'Purchase seeds/seedlings',
          description: `Purchase high-quality ${selectedCrop.name} seeds or seedlings from a reliable source.`,
          priority: 4,
          status: 'pending',
          dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
          estimatedDuration: 60,
          category: 'procurement',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        },
        {
          farmId: farmId,
          userId: userId,
          cropId: selectedCrop.id,
          title: 'Plan irrigation schedule',
          description: `Plan and set up irrigation schedule for ${selectedCrop.name} based on soil type and weather conditions.`,
          priority: 3,
          status: 'pending',
          dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
          estimatedDuration: 90,
          category: 'planning',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        }
      ];

      // Add tasks to Firestore
      const taskPromises = initialTasks.map(task => 
        addDoc(collection(db, 'tasks'), task)
      );

      await Promise.all(taskPromises);

      return { success: true };
    } catch (error) {
      console.error('Error creating initial tasks:', error);
      return { success: false, error: error.message };
    }
  },

  // Get user profile
  getUserProfile: async (userId) => {
    try {
      const userProfileRef = doc(db, 'userProfiles', userId);
      const userProfileSnap = await getDoc(userProfileRef);
      
      if (userProfileSnap.exists()) {
        return {
          success: true,
          data: { id: userProfileSnap.id, ...userProfileSnap.data() }
        };
      } else {
        return {
          success: false,
          error: 'User profile not found'
        };
      }
    } catch (error) {
      console.error('Error getting user profile:', error);
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Update user profile
  updateUserProfile: async (userId, updateData) => {
    try {
      const userProfileRef = doc(db, 'userProfiles', userId);
      
      await updateDoc(userProfileRef, {
        ...updateData,
        updatedAt: serverTimestamp()
      });

      return { success: true };
    } catch (error) {
      console.error('Error updating user profile:', error);
      return {
        success: false,
        error: error.message
      };
    }
  },

  // Check if user has completed onboarding
  hasCompletedOnboarding: async (userId) => {
    try {
      const userProfileRef = doc(db, 'userProfiles', userId);
      const userProfileSnap = await getDoc(userProfileRef);
      
      if (userProfileSnap.exists()) {
        const data = userProfileSnap.data();
        return {
          success: true,
          completed: data.onboardingCompleted || false
        };
      } else {
        return {
          success: true,
          completed: false
        };
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
};

export default onboardingService;
