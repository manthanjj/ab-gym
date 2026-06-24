import { PrismaClient, PlanTier, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding started...");

  // 1. Seed Plans
  const plans = [
    {
      name: "Silver",
      slug: "silver-plan",
      price: 999,
      duration: 30,
      tier: PlanTier.BASIC,
      description: "Essential access for fitness enthusiasts.",
    },
    {
      name: "Gold",
      slug: "gold-plan",
      price: 1999,
      duration: 30,
      tier: PlanTier.PREMIUM,
      description: "Standard access with additional amenities.",
    },
    {
      name: "Platinum",
      slug: "platinum-plan",
      price: 3499,
      duration: 30,
      tier: PlanTier.ELITE,
      description: "Premium access to all facilities and trainers.",
    },
  ];

  for (const plan of plans) {
    await prisma.plan.upsert({
      where: { slug: plan.slug },
      update: plan,
      create: plan,
    });
  }
  console.log("Plans seeded.");

  // 2. Seed Gym Locations
  const cities = [
    { city: "Mumbai", state: "Maharashtra" },
    { city: "Delhi", state: "Delhi" },
    { city: "Bangalore", state: "Karnataka" },
    { city: "Hyderabad", state: "Telangana" },
    { city: "Pune", state: "Maharashtra" },
    { city: "Ahmedabad", state: "Gujarat" },
    { city: "Chennai", state: "Tamil Nadu" },
    { city: "Kolkata", state: "West Bengal" },
    { city: "Gurugram", state: "Haryana" },
    { city: "Jaipur", state: "Rajasthan" },
  ];

  const locations = [];
  for (let i = 1; i <= 30; i++) {
    const cityData = cities[i % cities.length];
    locations.push({
      name: `AB Gym ${cityData.city} Center ${Math.ceil(i / cities.length)}`,
      city: cityData.city,
      state: cityData.state,
      address: `${i * 10}, Main Road, Phase ${i % 5 + 1}, ${cityData.city}`,
      phone: `+91 ${9876500000 + i}`,
      amenities: "Parking, Shower, Locker, AC, Personal Training",
      rating: 4.0 + (i % 10) / 10,
    });
  }

  for (const loc of locations) {
    await prisma.gymLocation.create({ data: loc });
  }
  console.log("30 Gym Locations seeded.");

  // 3. Seed Exercises
  const exerciseData = [
    // Chest
    { name: "Bench Press", slug: "bench-press", muscleGroup: "Chest", equipment: "Barbell", difficulty: "Intermediate", category: "Strength" },
    { name: "Dumbbell Flys", slug: "dumbbell-flys", muscleGroup: "Chest", equipment: "Dumbbell", difficulty: "Beginner", category: "Strength" },
    { name: "Push Ups", slug: "push-ups", muscleGroup: "Chest", equipment: "Bodyweight", difficulty: "Beginner", category: "Strength" },
    { name: "Incline Press", slug: "incline-press", muscleGroup: "Chest", equipment: "Barbell", difficulty: "Intermediate", category: "Strength" },
    { name: "Cable Crossover", slug: "cable-crossover", muscleGroup: "Chest", equipment: "Cable", difficulty: "Intermediate", category: "Strength" },
    // Back
    { name: "Deadlift", slug: "deadlift", muscleGroup: "Back", equipment: "Barbell", difficulty: "Advanced", category: "Strength" },
    { name: "Pull Ups", slug: "pull-ups", muscleGroup: "Back", equipment: "Bodyweight", difficulty: "Intermediate", category: "Strength" },
    { name: "Lat Pulldown", slug: "lat-pulldown", muscleGroup: "Back", equipment: "Machine", difficulty: "Beginner", category: "Strength" },
    { name: "Seated Row", slug: "seated-row", muscleGroup: "Back", equipment: "Machine", difficulty: "Beginner", category: "Strength" },
    { name: "Dumbbell Row", slug: "dumbbell-row", muscleGroup: "Back", equipment: "Dumbbell", difficulty: "Beginner", category: "Strength" },
    // Legs
    { name: "Squats", slug: "squats", muscleGroup: "Legs", equipment: "Barbell", difficulty: "Intermediate", category: "Strength" },
    { name: "Leg Press", slug: "leg-press", muscleGroup: "Legs", equipment: "Machine", difficulty: "Beginner", category: "Strength" },
    { name: "Lunges", slug: "lunges", muscleGroup: "Legs", equipment: "Dumbbell", difficulty: "Beginner", category: "Strength" },
    { name: "Leg Extension", slug: "leg-extension", muscleGroup: "Legs", equipment: "Machine", difficulty: "Beginner", category: "Strength" },
    { name: "Calf Raises", slug: "calf-raises", muscleGroup: "Legs", equipment: "Machine", difficulty: "Beginner", category: "Strength" },
    // Shoulders
    { name: "Overhead Press", slug: "overhead-press", muscleGroup: "Shoulders", equipment: "Barbell", difficulty: "Intermediate", category: "Strength" },
    { name: "Lateral Raise", slug: "lateral-raise", muscleGroup: "Shoulders", equipment: "Dumbbell", difficulty: "Beginner", category: "Strength" },
    { name: "Front Raise", slug: "front-raise", muscleGroup: "Shoulders", equipment: "Dumbbell", difficulty: "Beginner", category: "Strength" },
    { name: "Arnold Press", slug: "arnold-press", muscleGroup: "Shoulders", equipment: "Dumbbell", difficulty: "Intermediate", category: "Strength" },
    // Arms
    { name: "Bicep Curl", slug: "bicep-curl", muscleGroup: "Arms", equipment: "Dumbbell", difficulty: "Beginner", category: "Strength" },
    { name: "Hammer Curl", slug: "hammer-curl", muscleGroup: "Arms", equipment: "Dumbbell", difficulty: "Beginner", category: "Strength" },
    { name: "Tricep Pushdown", slug: "tricep-pushdown", muscleGroup: "Arms", equipment: "Cable", difficulty: "Beginner", category: "Strength" },
    { name: "Skull Crushers", slug: "skull-crushers", muscleGroup: "Arms", equipment: "Barbell", difficulty: "Intermediate", category: "Strength" },
    // Core
    { name: "Plank", slug: "plank", muscleGroup: "Core", equipment: "Bodyweight", difficulty: "Beginner", category: "Strength" },
    { name: "Crunches", slug: "crunches", muscleGroup: "Core", equipment: "Bodyweight", difficulty: "Beginner", category: "Strength" },
    { name: "Leg Raises", slug: "leg-raises", muscleGroup: "Core", equipment: "Bodyweight", difficulty: "Beginner", category: "Strength" },
    { name: "Russian Twist", slug: "russian-twist", muscleGroup: "Core", equipment: "Dumbbell", difficulty: "Beginner", category: "Strength" },
  ];

  for (const ex of exerciseData) {
    await prisma.exercise.upsert({
      where: { slug: ex.slug },
      update: ex,
      create: {
        ...ex,
        instructions: `Standard ${ex.name} instructions: Ensure proper form throughout the movement.`,
        description: `Effective exercise for targeting ${ex.muscleGroup.toLowerCase()}.`,
      },
    });
  }
  console.log("27 Exercises seeded.");

  // 4. Seed Workout Plans
  const workoutPlanTemplates = [
    { name: "Push Day", exercises: ["bench-press", "overhead-press", "lateral-raise", "tricep-pushdown"] },
    { name: "Pull Day", exercises: ["deadlift", "pull-ups", "seated-row", "bicep-curl"] },
    { name: "Leg Day", exercises: ["squats", "leg-press", "lunges", "calf-raises"] },
    { name: "Upper Body", exercises: ["bench-press", "dumbbell-row", "overhead-press", "tricep-pushdown"] },
    { name: "Full Body", exercises: ["squats", "bench-press", "deadlift", "plank"] },
    { name: "HIIT Fat Burner", exercises: ["push-ups", "lunges", "crunches", "russian-twist"] },
    { name: "Core Crusher", exercises: ["plank", "crunches", "leg-raises", "russian-twist"] },
    { name: "Strength Builder", exercises: ["deadlift", "squats", "bench-press", "overhead-press"] },
  ];

  for (const plan of workoutPlanTemplates) {
    const createdPlan = await prisma.workoutPlan.create({
      data: {
        name: plan.name,
        description: `Targeted workout for ${plan.name.toLowerCase()}.`,
      },
    });

    for (let i = 0; i < plan.exercises.length; i++) {
      const ex = await prisma.exercise.findUnique({ where: { slug: plan.exercises[i] } });
      if (ex) {
        await prisma.workoutExercise.create({
          data: {
            workoutPlanId: createdPlan.id,
            exerciseId: ex.id,
            order: i + 1,
            sets: 3,
            reps: 12,
          },
        });
      }
    }
  }
  console.log("8 Workout Plans seeded.");

  // 5. Seed Initial Admin
  const adminPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@abgym.com" },
    update: {},
    create: {
      email: "admin@abgym.com",
      name: "System Admin",
      password: adminPassword,
      role: Role.ADMIN,
    },
  });
  console.log("Admin user seeded (admin@abgym.com / admin123).");

  console.log("Seeding completed successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
