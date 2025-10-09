import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders MindStride homepage with Login and Signup buttons", () => {
  render(<App />);

  // Verify homepage text
  expect(screen.getByText(/Welcome to MindStride/i)).toBeInTheDocument();

  // Verify buttons
  expect(screen.getByText(/Log In/i)).toBeInTheDocument();
  expect(screen.getByText(/Sign Up/i)).toBeInTheDocument();
});
