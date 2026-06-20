import type { Plan } from '../types/plan'

export const plans: Plan[] = [
  {
    id: 'cam-unlimited',
    name: 'Cam Unlimited',
    description:
      'Unlimited cloud recordings for your cameras with smart event storage.',
      monthlyPrice: 9.99,
      yearlyPrice: 99.99,
      wasPrice: 12.99,
    features: ['Unlimited cameras', 'Cloud history', 'Smart detection'],
  },
  {
    id: 'cam-plus',
    name: 'Cam Unlimited',
    description:
      'Advanced alerts and recording features for a smaller camera setup.',
    monthlyPrice: 5.99,
      yearlyPrice: 59.99,
      wasPrice: 7.99,
    features: ['Person detection', 'Package detection', 'Cloud storage'],
  },
]
