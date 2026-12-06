// Seed script: fills the database with an admin, a normal user, categories, tags, expenses and budgets.
// Run it with:  npx prisma db seed     (it clears the old data first)
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  { name: "Food", color: "#f28c28" },
  { name: "Transport", color: "#5fb3b3" },
  { name: "Bills", color: "#c9a27e" },
  { name: "Shopping", color: "#e0574f" },
  { name: "Education", color: "#8fb339" },
  { name: "Health", color: "#f4a6a0" },
  { name: "Entertainment", color: "#a77bb5" },
];

const tagNames = ["essential", "monthly", "one-time", "shared", "impulse"];

// [title, amount, category, daysAgo, note, tags]
const userExpenses: [string, number, string, number, string, string[]][] = [
  ["Groceries at Imtiaz", 6850, "Food", 1, "Weekly grocery run: rice, milk, vegetables.", ["essential"]],
  ["Careem to campus", 780, "Transport", 2, "Late evening ride back from the lab.", []],
  ["Electricity bill", 9400, "Bills", 4, "Monthly bill, paid online.", ["essential", "monthly"]],
  ["Textbook: Web Programming", 3200, "Education", 5, "Second-hand copy from the book fair.", ["one-time"]],
  ["Cafeteria lunch", 450, "Food", 6, "Biryani and a cold drink.", []],
  ["Pharmacy", 1250, "Health", 8, "Vitamins and cough syrup.", ["essential"]],
  ["Movie night", 2200, "Entertainment", 10, "Two tickets and popcorn.", ["shared", "impulse"]],
  ["Winter jacket", 7900, "Shopping", 13, "Bought during the sale.", ["one-time"]],
  ["Internet bill", 3000, "Bills", 17, "Monthly broadband package.", ["essential", "monthly"]],
  ["Metro bus card top-up", 1000, "Transport", 19, "Top-up for the month.", ["monthly"]],
  ["Online course", 4500, "Education", 25, "Cybersecurity fundamentals course.", ["one-time"]],
  ["Dinner with friends", 3600, "Food", 29, "Birthday dinner, split four ways.", ["shared"]],
  ["Dentist visit", 5000, "Health", 34, "Routine check-up and cleaning.", ["essential"]],
  ["Phone cover and charger", 1800, "Shopping", 38, "Replacement charger cable.", ["impulse"]],
  ["Fuel", 4000, "Transport", 43, "Petrol for the week.", []],
  ["Streaming subscription", 1100, "Entertainment", 51, "Monthly plan.", ["monthly"]],
  ["Gas bill", 2300, "Bills", 57, "Monthly gas bill.", ["essential", "monthly"]],
];

const adminExpenses: [string, number, string, number, string, string[]][] = [
  ["Office stationery", 2400, "Shopping", 3, "Notebooks and pens.", ["one-time"]],
  ["Team lunch", 5200, "Food", 9, "Lunch for the team.", ["shared"]],
  ["Taxi to airport", 3100, "Transport", 15, "", []],
  ["Software subscription", 6500, "Bills", 21, "Yearly plan.", ["monthly"]],
];

function daysAgo(n: number): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - n));
}

async function main() {
  // Start clean (children first)
  await prisma.budget.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Passwords are hashed, never stored as plain text
  const admin = await prisma.user.create({
    data: { name: "Admin", email: "admin@test.com", passwordHash: await bcrypt.hash("Admin@123", 12), role: "ADMIN" },
  });
  const user = await prisma.user.create({
    data: { name: "Maryam", email: "user@test.com", passwordHash: await bcrypt.hash("User@123", 12), role: "USER" },
  });

  const categoryByName = new Map<string, string>();
  for (const c of categories) {
    const created = await prisma.category.create({ data: c });
    categoryByName.set(c.name, created.id);
  }

  const tagByName = new Map<string, string>();
  for (const name of tagNames) {
    const created = await prisma.tag.create({ data: { name } });
    tagByName.set(name, created.id);
  }

  const make = async (owner: string, rows: typeof userExpenses) => {
    for (const [title, amount, category, ago, note, tags] of rows) {
      await prisma.expense.create({
        data: {
          title,
          amount,
          note,
          date: daysAgo(ago),
          userId: owner,
          categoryId: categoryByName.get(category)!,
          tags: { connect: tags.map((t) => ({ id: tagByName.get(t)! })) },
        },
      });
    }
  };
  await make(user.id, userExpenses);
  await make(admin.id, adminExpenses);

  const month = new Date().toISOString().slice(0, 7);
  for (const [name, limit] of [["Food", 15000], ["Transport", 6000], ["Shopping", 8000]] as const) {
    await prisma.budget.create({ data: { userId: user.id, categoryId: categoryByName.get(name)!, month, limit } });
  }

  console.log("Seed complete:");
  console.log("  admin@test.com / Admin@123 (ADMIN)");
  console.log("  user@test.com  / User@123  (USER)");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
