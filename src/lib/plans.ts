/*
 * PLAN DETAILS
 * Names, descriptions and "What's included" for each plan, matched to the
 * Supabase diet_packages row by its length in days. Prices still come from
 * Supabase (and the Christmas prices from christmasSale.ts).
 */

export type PlanService = { title: string; text: string };

export type PlanDetails = {
  days: number;
  name: string;
  /** e.g. "3 Months" */
  length: string;
  tag?: string;
  description: string;
  /** "Everything in Vitanly Essential, plus:" for the bigger plans */
  includesPrevious?: string;
  services: PlanService[];
};

export const PLAN_DETAILS: PlanDetails[] = [
  {
    days: 90,
    name: "Vitanly Essential",
    length: "3 Months",
    description:
      "Science-backed nutrition, practical guidance and continuous support to help clients work towards a healthier, fitter and more energetic lifestyle.",
    services: [
      { title: "Personal Dietitian", text: "Expert guidance and continuous support from a dedicated dietitian" },
      { title: "Personalized Diet Plan", text: "A custom plan based on goals, lifestyle and food preferences" },
      { title: "Health Assessment", text: "Detailed review of current health, lifestyle and nutrition needs" },
      { title: "3 Scheduled Consultations", text: "One-to-one consultation per month, 3 in total" },
      { title: "Monthly Diet Review", text: "Regular plan updates and adjustments based on progress" },
      { title: "Physical Activity Guidance", text: "Simple and effective activity recommendations according to routine" },
      { title: "Food Alternatives & Portion Guidance", text: "Flexible meal options and portion advice" },
      { title: "Hydration & Sleep Guidance", text: "Practical tips to improve hydration and sleep quality" },
      { title: "Healthy Recipe Collection", text: "Easy, nutritious and tasty homemade recipes" },
      { title: "Habit-Building Guidance", text: "Support to build long-term healthy daily habits" },
      { title: "24-Hour Staffed Customer Support", text: "Timely assistance and program support" },
      { title: "7-Day Pause Facility", text: "Pause the program for up to 7 days" },
    ],
  },
  {
    days: 180,
    name: "Vitanly Transform",
    length: "6 Months",
    description:
      "Extended nutrition coaching, structured lifestyle guidance and consistent support to help clients achieve a healthier, fitter and more balanced lifestyle.",
    includesPrevious: "Everything in Vitanly Essential, plus:",
    services: [
      { title: "6 Scheduled Consultations", text: "One-to-one consultation per month, 6 in total" },
      { title: "Detailed Progress Reports", text: "Monthly insights into progress, habits and key improvements" },
      { title: "Regular Diet Revisions", text: "Timely updates to the diet plan based on progress and requirements" },
      { title: "Smart Grocery Guidance", text: "Practical grocery checklist with healthier, budget-friendly options" },
      { title: "Eating-Out & Restaurant Guide", text: "Make healthier choices while eating out or ordering in" },
      { title: "Travel Nutrition Guide", text: "Simple and flexible nutrition tips during travel" },
      { title: "Festival & Social Food Guidance", text: "Enjoy special occasions mindfully without guilt" },
      { title: "Craving Management", text: "Practical strategies to handle cravings and emotional eating" },
      { title: "Structured Physical Activity Guidance", text: "Activity recommendations tailored to routine and goals" },
      { title: "Skin and Hair Care Guidance", text: "Nutrition support for healthier skin and stronger hair" },
      { title: "24-Hour Staffed Customer Support", text: "Timely assistance and program support" },
      { title: "15-Day Pause Facility", text: "Pause the program for up to 15 days" },
    ],
  },
  {
    days: 270,
    name: "Vitanly Complete",
    length: "9 Months",
    tag: "Premium Package",
    description:
      "For clients who want long-term personalized nutrition coaching, lifestyle development and a structured maintenance strategy.",
    includesPrevious: "Everything in Vitanly Transform, plus:",
    services: [
      { title: "9 Scheduled One-to-One Consultations", text: "Personal consultation every month with a dietitian/nutritionist" },
      { title: "Detailed Quarterly Progress Assessments", text: "In-depth review of progress, measurements and relevant health markers" },
      { title: "Advanced Meal-Planning Variations", text: "Customized and progressive meal plans to suit goals and lifestyle" },
      { title: "Family Meal-Planning Guidance", text: "Simple, balanced and practical meal planning for clients and their family" },
      { title: "Personalized Travel & Vacation Nutrition Strategy", text: "Flexible and realistic diet guidance while travelling" },
      { title: "More Extensive Lifestyle & Routine Coaching", text: "Personalized guidance for daily habits, sleep, stress and overall well-being" },
      { title: "Body Composition Tracking", text: "Track weight, body fat and muscle changes, if suitable equipment is available" },
      { title: "Advanced Habit & Consistency Review", text: "Identify challenges, stay accountable and build long-term consistency" },
      { title: "Maintenance Diet Planning", text: "Sustainable long-term diet plan to help maintain progress" },
      { title: "Weight-Regain Prevention Strategies", text: "Practical guidance to maintain progress and avoid old patterns" },
      { title: "Long-Term Independent Food-Choice Education", text: "Learn to make smarter, healthier food choices confidently" },
      { title: "Final Nutrition & Lifestyle Maintenance Blueprint", text: "Personalized plan for sustainable habits beyond the program" },
      { title: "Priority Support", text: "Quicker priority assistance during published working hours" },
      { title: "21-Day Pause Facility", text: "Pause the program for up to 21 days" },
      { title: "Final Program Evaluation & Next-Step Roadmap", text: "Complete program review with personalized next steps" },
    ],
  },
];

export const planDetailsFor = (days: number) =>
  PLAN_DETAILS.find((plan) => plan.days === days);
