import type { Centre, DiningHall, Meal, Order, OrderItem, OrderStatus } from '../types';
import { addDaysToIsoDate, getTodayIst } from '../utils/date';

export const SEED_CENTRES: Centre[] = [
  {
    id: 'centre-sannidhanam',
    name: 'Sabarimala Sannidhanam',
    location: 'Pathanamthitta, Kerala',
    description: 'Upper temple complex dining halls serving sattvic vegetarian meals daily.',
  },
  {
    id: 'centre-pamba',
    name: 'Pamba Base Camp',
    location: 'Pamba Triveni, Kerala',
    description: 'Foothills pilgrim dining halls along the sacred Pamba riverfront.',
  },
];

export const SEED_DINING_HALLS: DiningHall[] = [
  {
    id: 'hall-sn-1',
    centreId: 'centre-sannidhanam',
    name: 'Malikappuram Annadana Mandapam',
    capacity: 600,
    timings: '6:30 AM – 9:30 PM',
  },
  {
    id: 'hall-sn-2',
    centreId: 'centre-sannidhanam',
    name: 'Sree Dharmasastha Bhojana Sala',
    capacity: 450,
    timings: '7:00 AM – 9:00 PM',
  },
  {
    id: 'hall-sn-3',
    centreId: 'centre-sannidhanam',
    name: 'Lower Thirumuttam Dining Hall',
    capacity: 300,
    timings: '7:30 AM – 8:30 PM',
  },
  {
    id: 'hall-pm-1',
    centreId: 'centre-pamba',
    name: 'Triveni Pilgrim Dining Hall',
    capacity: 500,
    timings: '6:00 AM – 10:00 PM',
  },
  {
    id: 'hall-pm-2',
    centreId: 'centre-pamba',
    name: 'Pamba Ganapathi Annadana Hall',
    capacity: 350,
    timings: '6:30 AM – 9:30 PM',
  },
  {
    id: 'hall-pm-3',
    centreId: 'centre-pamba',
    name: 'Hilltop Transit Bhojana Sala',
    capacity: 250,
    timings: '7:00 AM – 9:00 PM',
  },
];

export const SEED_MEALS: Meal[] = [
  // Sabarimala Sannidhanam (9 meals)
  {
    id: 'meal-sn-1',
    centreId: 'centre-sannidhanam',
    name: 'Breakfast',
    description: 'Steamed idli, medu vada, sambar, coconut chutney, and warm tulsi ginger tea.',
    priceInr: 40,
    servingWindow: '6:30 AM – 9:30 AM',
    category: 'Breakfast',
    active: true,
  },
  {
    id: 'meal-sn-2',
    centreId: 'centre-sannidhanam',
    name: 'Puttu & Kadala Curry',
    description: 'Traditional Kerala red rice puttu served with mildly spiced black chickpea curry.',
    priceInr: 50,
    servingWindow: '7:00 AM – 10:00 AM',
    category: 'Breakfast',
    active: true,
  },
  {
    id: 'meal-sn-3',
    centreId: 'centre-sannidhanam',
    name: 'Veg Lunch Thali',
    description: 'Matta rice, parippu, sambar, avial, thoran, pachadi, pappadam, and pickle on leaf.',
    priceInr: 60,
    servingWindow: '12:00 PM – 3:00 PM',
    category: 'Lunch',
    active: true,
  },
  {
    id: 'meal-sn-4',
    centreId: 'centre-sannidhanam',
    name: 'Sadhya Special Meal',
    description: 'Festive banana-leaf feast with 11 classic curries, olan, kootu curry, and ada payasam.',
    priceInr: 120,
    servingWindow: '12:30 PM – 2:30 PM',
    category: 'Lunch',
    active: true,
  },
  {
    id: 'meal-sn-5',
    centreId: 'centre-sannidhanam',
    name: 'Curd Rice & Pickle',
    description: 'Cooling tempered curd rice garnished with pomegranate, ginger, and curry leaves.',
    priceInr: 35,
    servingWindow: '12:00 PM – 4:00 PM',
    category: 'Lunch',
    active: true,
  },
  {
    id: 'meal-sn-6',
    centreId: 'centre-sannidhanam',
    name: 'Paal Payasam Cup',
    description: 'Slow-simmered traditional temple milk pudding prepared with raw rice and cardamom.',
    priceInr: 45,
    servingWindow: '11:00 AM – 8:00 PM',
    category: 'Prasadam',
    active: false,
  },
  {
    id: 'meal-sn-7',
    centreId: 'centre-sannidhanam',
    name: 'Light Kanji Dinner',
    description: 'Warm rice gruel served with green gram thoran, roasted pappadam, and mango pickle.',
    priceInr: 35,
    servingWindow: '6:30 PM – 9:00 PM',
    category: 'Dinner',
    active: true,
  },
  {
    id: 'meal-sn-8',
    centreId: 'centre-sannidhanam',
    name: 'Chapati & Veg Kurma',
    description: 'Three soft whole-wheat chapatis with mild coconut-cashew mixed vegetable kurma.',
    priceInr: 55,
    servingWindow: '6:30 PM – 9:30 PM',
    category: 'Dinner',
    active: true,
  },
  {
    id: 'meal-sn-9',
    centreId: 'centre-sannidhanam',
    name: 'Appam & Veg Stew',
    description: 'Lacy fermented rice hoppers paired with gently spiced coconut milk vegetable stew.',
    priceInr: 65,
    servingWindow: '7:00 PM – 9:30 PM',
    category: 'Dinner',
    active: false,
  },

  // Pamba Base Camp (9 meals)
  {
    id: 'meal-pm-1',
    centreId: 'centre-pamba',
    name: 'Breakfast',
    description: 'Hot pongal, soft idli, drumstick sambar, and roasted Bengal gram chutney.',
    priceInr: 40,
    servingWindow: '6:00 AM – 9:30 AM',
    category: 'Breakfast',
    active: true,
  },
  {
    id: 'meal-pm-2',
    centreId: 'centre-pamba',
    name: 'Upma & Banana',
    description: 'Rava upma tempered with mustard and curry leaves, served with small Kerala plantain.',
    priceInr: 30,
    servingWindow: '6:00 AM – 9:30 AM',
    category: 'Breakfast',
    active: true,
  },
  {
    id: 'meal-pm-3',
    centreId: 'centre-pamba',
    name: 'Veg Lunch Thali',
    description: 'Kerala matta rice, sambar, moru curry, cabbage thoran, koottu, and crispy pappadam.',
    priceInr: 60,
    servingWindow: '11:30 AM – 3:30 PM',
    category: 'Lunch',
    active: true,
  },
  {
    id: 'meal-pm-4',
    centreId: 'centre-pamba',
    name: 'Lemon Rice Combo',
    description: 'Tangy lemon rice tossed with peanuts and roasted gram, paired with spiced curd.',
    priceInr: 45,
    servingWindow: '11:30 AM – 5:00 PM',
    category: 'Lunch',
    active: true,
  },
  {
    id: 'meal-pm-5',
    centreId: 'centre-pamba',
    name: 'Sadhya Special Meal',
    description: 'Full vegetarian feast served on plantain leaf with warm payasam dessert.',
    priceInr: 120,
    servingWindow: '12:30 PM – 2:30 PM',
    category: 'Lunch',
    active: false,
  },
  {
    id: 'meal-pm-6',
    centreId: 'centre-pamba',
    name: 'Poha & Sukku Coffee',
    description: 'Flattened rice sautéed with grated coconut and paired with spiced dry-ginger coffee.',
    priceInr: 35,
    servingWindow: '4:00 PM – 6:30 PM',
    category: 'Prasadam',
    active: true,
  },
  {
    id: 'meal-pm-7',
    centreId: 'centre-pamba',
    name: 'Chapati & Dal Fry',
    description: 'Soft whole-wheat chapatis with comforting yellow moong dal and cucumber salad.',
    priceInr: 55,
    servingWindow: '6:30 PM – 9:30 PM',
    category: 'Dinner',
    active: true,
  },
  {
    id: 'meal-pm-8',
    centreId: 'centre-pamba',
    name: 'Dosa & Sambar',
    description: 'Two crisp golden dosas served hot with traditional temple sambar and chutney.',
    priceInr: 50,
    servingWindow: '6:30 PM – 9:30 PM',
    category: 'Dinner',
    active: true,
  },
  {
    id: 'meal-pm-9',
    centreId: 'centre-pamba',
    name: 'Ada Pradhaman Bowl',
    description: 'Rich jaggery and coconut milk rice-flake dessert prepared for festival evenings.',
    priceInr: 55,
    servingWindow: '5:00 PM – 8:30 PM',
    category: 'Prasadam',
    active: false,
  },
];

const SAMPLE_PILGRIMS = [
  'Aravind Nair',
  'Lakshmi Menon',
  'Suresh Kumar',
  'Deepa Krishnan',
  'Harish Pillai',
  'Meera Subramanian',
  'Karthik Iyer',
  'Ananya Warrier',
  'Raghavan Nambiar',
  'Sowmya Ramesh',
  'Prakash Shenoy',
  'Vidya Gopal',
  'Narayanan Bhatt',
  'Kavitha Raj',
  'Srinivas Rao',
  'Gayathri Devi',
  'Unnikrishnan V',
  'Nandini Sharma',
  'Balachandran K',
  'Revathi Sundar',
];

const SAMPLE_PHONES = [
  '9847012345',
  '9446123456',
  '9895234567',
  '9745345678',
  '9633456789',
  '9526567890',
  '9048678901',
  '8921789012',
  '8547890123',
  '9947901234',
  '9846112233',
  '9447223344',
  '9895334455',
  '9744445566',
  '9656556677',
  '9567667788',
  '9061778899',
  '8848889900',
  '8281990011',
  '7907001122',
];

export function createSeedOrders(): Order[] {
  const today = getTodayIst();
  const orders: Order[] = [];

  for (let i = 0; i < 50; i += 1) {
    const centre = SEED_CENTRES[i % SEED_CENTRES.length] ?? SEED_CENTRES[0]!;
    const centreHalls = SEED_DINING_HALLS.filter((hall) => hall.centreId === centre.id);
    const hall = centreHalls[i % centreHalls.length] ?? centreHalls[0]!;
    const centreMeals = SEED_MEALS.filter(
      (meal) => meal.centreId === centre.id && meal.active,
    );

    const primaryMeal = centreMeals[i % centreMeals.length] ?? centreMeals[0]!;
    const secondaryMeal = centreMeals[(i + 2) % centreMeals.length];

    const items: OrderItem[] = [
      {
        mealId: primaryMeal.id,
        name: primaryMeal.name,
        priceInr: primaryMeal.priceInr,
        quantity: (i % 3) + 1,
      },
    ];

    if (secondaryMeal && secondaryMeal.id !== primaryMeal.id && i % 2 === 0) {
      items.push({
        mealId: secondaryMeal.id,
        name: secondaryMeal.name,
        priceInr: secondaryMeal.priceInr,
        quantity: (i % 2) + 1,
      });
    }

    const totalAmountInr = items.reduce(
      (sum, item) => sum + item.priceInr * item.quantity,
      0,
    );

    const dayOffset = (i % 10) - 2; // spans 2 days ago to 7 days ahead
    const mealDate = addDaysToIsoDate(today, dayOffset);
    const status: OrderStatus = i % 5 === 0 ? 'CANCELLED' : 'CONFIRMED';

    const orderNum = String(1001 + i).padStart(5, '0');
    const createdDate = new Date(Date.now() - (50 - i) * 3600 * 1000).toISOString();

    orders.push({
      id: `order-${orderNum}`,
      orderNumber: `TDB-${orderNum}`,
      centreId: centre.id,
      centreName: centre.name,
      diningHallId: hall.id,
      diningHallName: hall.name,
      pilgrimName: SAMPLE_PILGRIMS[i % SAMPLE_PILGRIMS.length] ?? 'Pilgrim Guest',
      phone: SAMPLE_PHONES[i % SAMPLE_PHONES.length] ?? '9847000000',
      mealDate,
      items,
      totalAmountInr,
      status,
      createdAt: createdDate,
    });
  }

  return orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
