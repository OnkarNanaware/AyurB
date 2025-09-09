import express from 'express';
import multer from 'multer';
import Progress from '../models/Progress';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/meals/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
  }
});

const upload = multer({ storage });

// Upload meal photo
router.post('/upload-meal', authMiddleware, upload.single('mealPhoto'), async (req, res) => {
  try {
    const { dietPlanId, mealType, date, notes } = req.body;
    const mealPhotoPath = req.file?.filename;

    let progress = await Progress.findOne({
      patientId: req.userId,
      dietPlanId,
      date: new Date(date).setHours(0, 0, 0, 0)
    });

    if (!progress) {
      progress = new Progress({
        patientId: req.userId,
        dietPlanId,
        date: new Date(date),
        mealPhotos: {}
      });
    }

    if (mealPhotoPath) {
      progress.mealPhotos = {
        ...progress.mealPhotos,
        [mealType]: mealPhotoPath
      };
    }

    if (notes) {
      progress.notes = notes;
    }

    // Simulate ML analysis
    progress.mlAnalysis = {
      foodItems: ['rice', 'vegetables', 'dal'], // This would come from actual ML model
      nutrients: {
        calories: 400,
        protein: 15,
        carbs: 60,
        fat: 10
      },
      doshaCompliance: 85 // Percentage compliance with dosha recommendations
    };

    await progress.save();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get progress for a diet plan
router.get('/diet-plan/:dietPlanId', authMiddleware, async (req, res) => {
  try {
    const progress = await Progress.find({
      patientId: req.userId,
      dietPlanId: req.params.dietPlanId
    }).sort({ date: -1 });

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update daily progress
router.post('/daily-update', authMiddleware, async (req, res) => {
  try {
    const { dietPlanId, date, symptoms, energyLevel, digestiveHealth, notes } = req.body;

    let progress = await Progress.findOne({
      patientId: req.userId,
      dietPlanId,
      date: new Date(date).setHours(0, 0, 0, 0)
    });

    if (!progress) {
      progress = new Progress({
        patientId: req.userId,
        dietPlanId,
        date: new Date(date)
      });
    }

    progress.symptoms = symptoms || [];
    progress.energyLevel = energyLevel;
    progress.digestiveHealth = digestiveHealth;
    progress.notes = notes;

    await progress.save();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;