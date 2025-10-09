export const setupDemoUser = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if demo user already exists
  const exists = users.find((u) => u.username === "Nmvk");
  if (!exists) {
    users.push({ username: "Nmvk", password: "Pwd@99" });
    localStorage.setItem("users", JSON.stringify(users));
    console.log("Demo user added successfully!");
  }
};
