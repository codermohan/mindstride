import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BookmarksPage from "../pages/BookmarksPage";

test("renders bookmarks header", () => {
  localStorage.setItem("loggedInUser", JSON.stringify({ username: "Nmvk" }));
  render(
    <MemoryRouter>
      <BookmarksPage />
    </MemoryRouter>
  );
  expect(screen.getByText(/My Bookmarks/i)).toBeInTheDocument();
});
