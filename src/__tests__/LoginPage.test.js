import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
window.alert = jest.fn();
test("renders login form and handles correct credentials", () => {
  // Arrange
  localStorage.setItem(
    "users",
    JSON.stringify([{ username: "Nmvk", password: "Pwd@99" }])
  );

  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>
  );

  // Act
  fireEvent.change(screen.getByPlaceholderText(/Username/i), {
    target: { value: "Nmvk" },
  });
  fireEvent.change(screen.getByPlaceholderText(/Password/i), {
    target: { value: "Pwd@99" },
  });

  fireEvent.click(screen.getByRole("button", { name: /login/i }));

  // Assert
  expect(localStorage.getItem("loggedInUser")).toContain("Nmvk");
});
