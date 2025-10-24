export const initializeUsers = () => {
  const existingUsers = JSON.parse(localStorage.getItem("users"));
  if (!existingUsers) {
    const users = [
      {
        email: "admin@example.com",
        password: "admin123",
        role: "admin",
      },
      {
        email: "user@example.com",
        password: "user123",
        role: "user",
      },
      {
        email: "ser@example.com",
        password: "user1234",
        role: "user",
      },
      {
        email: "er@example.com",
        password: "user12345",
        role: "user",
      },
    ];
    localStorage.setItem("users", JSON.stringify(users));
  }
};
