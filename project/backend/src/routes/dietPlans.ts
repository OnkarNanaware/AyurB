import express from 'express';
import DietPlan from '../models/DietPlan';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Generate diet plan based on dosha
router.post('/generate', authMiddleware, async (req, res) => {
  try {
    const { doshaType, restrictions = [] } = req.body;
    
    const mealPlans = generateMealPlan(doshaType, restrictions);
    
    const dietPlan = new DietPlan({
      patientId: req.userId,
      title: `${doshaType.charAt(0).toUpperCase() + doshaType.slice(1)} Balancing Diet Plan`,
      description: `Personalized diet plan to balance your ${doshaType} dosha`,
      doshaType,
      meals: mealPlans,
      restrictions,
      status: 'draft'
    });

    await dietPlan.save();
    res.json(dietPlan);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get user's diet plans
router.get('/my-plans', authMiddleware, async (req, res) => {
  try {
    const dietPlans = await DietPlan.find({ patientId: req.userId })
      .populate('dietitianId', 'name email')
      .sort({ createdAt: -1 });
    res.json(dietPlans);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Approve diet plan (dietitian only)
router.put('/:id/approve', authMiddleware, async (req, res) => {
  try {
    if (req.userType !== 'dietitian') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { notes } = req.body;
    const dietPlan = await DietPlan.findByIdAndUpdate(
      req.params.id,
      {
        isApproved: true,
        status: 'active',
        dietitianId: req.userId,
        ...(notes && { notes })
      },
      { new: true }
    );

    res.json(dietPlan);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

function generateMealPlan(doshaType: string, restrictions: string[]) {
  const mealPlans: { [key: string]: any } = {
    vata: {
      breakfast: [
        {
          name: 'Warm Oats with Nuts',
          ingredients: ['oats', 'almonds', 'dates', 'warm milk'],
          calories: 350,
          properties: ['warm', 'nourishing', 'grounding']
        },
        {
          name: 'Spiced Porridge',
          ingredients: ['rice', 'ghee', 'cardamom', 'cinnamon'],
          calories: 300,
          properties: ['warm', 'easy to digest', 'calming']
        }
      ],
      lunch: [
        {
          name: 'Dal and Rice',
          ingredients: ['moong dal', 'rice', 'turmeric', 'cumin'],
          calories: 450,
          properties: ['warm', 'grounding', 'protein-rich']
        }
      ],
      dinner: [
        {
          name: 'Vegetable Soup',
          ingredients: ['seasonal vegetables', 'ginger', 'herbs'],
          calories: 250,
          properties: ['warm', 'light', 'nourishing']
        }
      ],
      snacks: [
        {
          name: 'Herbal Tea with Dates',
          ingredients: ['herbal tea', 'dates', 'almonds'],
          calories: 150,
          properties: ['warm', 'sweet', 'calming']
        }
      ]
    },
    pitta: {
      breakfast: [
        {
          name: 'Cool Fruit Bowl',
          ingredients: ['sweet fruits', 'coconut', 'mint'],
          calories: 250,
          properties: ['cool', 'sweet', 'refreshing']
        }
      ],
      lunch: [
        {
          name: 'Cooling Salad',
          ingredients: ['cucumber', 'lettuce', 'coconut water'],
          calories: 200,
          properties: ['cool', 'hydrating', 'light']
        }
      ],
      dinner: [
        {
          name: 'Steamed Vegetables',
          ingredients: ['broccoli', 'carrots', 'minimal spices'],
          calories: 300,
          properties: ['cool', 'easy to digest', 'calming']
        }
      ],
      snacks: [
        {
          name: 'Cooling Drink',
          ingredients: ['coconut water', 'mint', 'lime'],
          calories: 50,
          properties: ['cool', 'hydrating', 'refreshing']
        }
      ]
    },
    kapha: {
      breakfast: [
        {
          name: 'Spiced Tea with Light Snack',
          ingredients: ['ginger tea', 'honey', 'light crackers'],
          calories: 150,
          properties: ['warm', 'stimulating', 'light']
        }
      ],
      lunch: [
        {
          name: 'Spicy Lentil Curry',
          ingredients: ['red lentils', 'ginger', 'black pepper'],
          calories: 400,
          properties: ['warm', 'spicy', 'stimulating']
        }
      ],
      dinner: [
        {
          name: 'Light Vegetable Stir-fry',
          ingredients: ['green vegetables', 'garlic', 'minimal oil'],
          calories: 250,
          properties: ['warm', 'light', 'stimulating']
        }
      ],
      snacks: [
        {
          name: 'Herbal Tea',
          ingredients: ['ginger tea', 'cinnamon', 'cloves'],
          calories: 25,
          properties: ['warm', 'stimulating', 'digestive']
        }
      ]
    }
  };

  return mealPlans[doshaType] || mealPlans.vata;
}

export default router;