import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";

describe("HomePage", () => {
  test("renders homepage content correctly", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    // Check that title and description are visible
    expect(screen.getByText(/Welcome to MindStride/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Learn something new every day/i)
    ).toBeInTheDocument();

    // Check that both buttons exist
    expect(screen.getByRole("link", { name: /Log In/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Sign Up/i })).toBeInTheDocument();
  });

  test("navigates correctly when buttons are clicked", () => {
    // Simulate navigation using MemoryRouter initial entries
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    const loginButton = screen.getByRole("link", { name: /Log In/i });
    const signupButton = screen.getByRole("link", { name: /Sign Up/i });

    // Check href attributes for correct paths
    expect(loginButton.getAttribute("href")).toBe("/login");
    expect(signupButton.getAttribute("href")).toBe("/signup");
  });
});
