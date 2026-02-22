import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AdminPortal from "../pages/AdminPortal";
import { StoreContext } from "../context/StoreContext";

test("submits add product form (calls addProduct)", async () => {
  const user = userEvent.setup();
  const addProduct = vi.fn(() => Promise.resolve());

  render(
    <MemoryRouter>
      <StoreContext.Provider
        value={{
          products: [],
          addProduct,
          updateProductPrice: () => Promise.resolve(),
        }}
      >
        <AdminPortal />
      </StoreContext.Provider>
    </MemoryRouter>
  );

  await user.type(screen.getByPlaceholderText(/espresso roast/i), "Espresso Roast");
  await user.type(screen.getByPlaceholderText(/smooth/i), "Bold and smooth");
  await user.type(screen.getByPlaceholderText(/brazil/i), "Brazil");
  await user.type(screen.getByPlaceholderText(/11.50/i), "11.5");

  await user.click(screen.getByRole("button", { name: /add product/i }));

  expect(addProduct).toHaveBeenCalledTimes(1);
});