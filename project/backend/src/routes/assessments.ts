import express from 'express';
import Assessment from '../models/Assessment';
import User from '../models/User';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Dosha assessment questions
const doshaQuestions = [
  {
    id: '1',
    question: 'How would you describe your body frame?',
    options: [
      { text: 'Thin, light build', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Medium build', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Large, heavy build', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: '2',
    question: 'How is your appetite usually?',
    options: [
      { text: 'Variable, irregular', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Strong, regular', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Low, can skip meals', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: '3',
    question: 'How do you handle stress?',
    options: [
      { text: 'Get anxious, worried', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Get irritated, angry', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Stay calm, withdraw', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: '4',
    question: 'How is your sleep pattern?',
    options: [
      { text: 'Light sleeper, restless', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Good sleep, wake refreshed', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Heavy sleeper, hard to wake', vata: 0, pitta: 0, kapha: 3 }
    ]
  },
  {
    id: '5',
    question: 'How is your skin usually?',
    options: [
      { text: 'Dry, rough', vata: 3, pitta: 0, kapha: 0 },
      { text: 'Oily, sensitive', vata: 0, pitta: 3, kapha: 0 },
      { text: 'Smooth, thick', vata: 0, pitta: 0, kapha: 3 }
    ]
  }
];

// Get assessment questions
router.get('/questions', (req, res) => {
  res.json(doshaQuestions);
});

// Submit assessment
router.post('/submit', authMiddleware, async (req, res) => {
  try {
    const { responses } = req.body;
    
    // Calculate dosha scores
    let vataScore = 0;
    let pittaScore = 0;
    let kaphaScore = 0;

    responses.forEach((response: any) => {
      const question = doshaQuestions.find(q => q.id === response.questionId);
      if (question) {
        const option = question.options.find(o => o.text === response.answer);
        if (option) {
          vataScore += option.vata;
          pittaScore += option.pitta;
          kaphaScore += option.kapha;
        }
      }
    });

    // Determine primary dosha
    let primaryDosha = 'vata';
    if (pittaScore > vataScore && pittaScore > kaphaScore) {
      primaryDosha = 'pitta';
    } else if (kaphaScore > vataScore && kaphaScore > pittaScore) {
      primaryDosha = 'kapha';
    }

    // Create assessment
    const assessment = new Assessment({
      patientId: req.userId,
      responses,
      doshaScores: {
        vata: vataScore,
        pitta: pittaScore,
        kapha: kaphaScore
      },
      primaryDosha,
      recommendations: generateRecommendations(primaryDosha)
    });

    await assessment.save();

    // Update user's dosha profile
    await User.findByIdAndUpdate(req.userId, {
      doshaProfile: {
        vata: vataScore,
        pitta: pittaScore,
        kapha: kaphaScore,
        primaryDosha,
        lastAssessment: new Date()
      }
    });

    res.json(assessment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get user's assessments
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const assessments = await Assessment.find({ patientId: req.userId })
      .sort({ createdAt: -1 });
    res.json(assessments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

function generateRecommendations(primaryDosha: string): string[] {
  const recommendations: { [key: string]: string[] } = {
    vata: [
      'Eat warm, cooked foods',
      'Maintain regular meal times',
      'Include healthy oils in your diet',
      'Practice calming activities like yoga'
    ],
    pitta: [
      'Eat cooling foods',
      'Avoid spicy and fried foods',
      'Include sweet fruits in your diet',
      'Practice moderate exercise'
    ],
    kapha: [
      'Eat light, warm foods',
      'Include spices in your meals',
      'Avoid cold and heavy foods',
      'Engage in regular vigorous exercise'
    ]
  };

  return recommendations[primaryDosha] || [];
}

export default router;