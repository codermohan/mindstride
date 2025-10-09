import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SignupPage from "../pages/SignupPage";

describe("SignupPage", () => {
  test("renders signup form and handles user input", () => {
    render(
      <MemoryRouter>
        <SignupPage />
      </MemoryRouter>
    );

    // Correct placeholders from actual component
    const nameInput = screen.getByPlaceholderText(/Your name/i);
    const emailInput = screen.getByPlaceholderText(/you@example.com/i);
    const passwordInput = screen.getByPlaceholderText(/Password/i);
    const submitButton = screen.getByRole("button", { name: /Sign Up/i });

    fireEvent.change(nameInput, { target: { value: "Mohan" } });
    fireEvent.change(emailInput, { target: { value: "mohan@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "Pwd@99" } });
    fireEvent.click(submitButton);

    expect(screen.getByText(/Already have an account/i)).toBeInTheDocument();
  });
});
