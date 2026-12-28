import { createUser } from "@/src/repositories/user";

const users: [userName: string, email: string, password: string][] = [
  ["Taylor Black", "taylor.black@example.com", "Taylor@1234"],
  ["John Smith", "john.smith@example.com", "John@1234"],
  ["Sarah Wilson", "sarah.wilson@example.com", "Sarah#2026"],
  ["Michael Brown", "michael.brown@example.com", "Mike$7890"],
  ["Emma Davis", "emma.davis@example.com", "Emma@4567"],
  ["David Miller", "david.miller@example.com", "David#9876"],
  ["Sophia Taylor", "sophia.taylor@example.com", "Sophia$123"],
  ["James Anderson", "james.anderson@example.com", "James@2025"],
  ["Olivia Thomas", "olivia.thomas@example.com", "Olivia#789"],
  ["Daniel White", "daniel.white@example.com", "Daniel$456"],
];

async function main() {
  for (const user of users) {
    await createUser(...user);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
