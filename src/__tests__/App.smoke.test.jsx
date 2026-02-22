import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";
import { StoreContext } from "../context/StoreContext";

function wrap(ui, route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <StoreContext.Provider
        value={{
          storeInfo: { name: "Coffee R Us", description: "Test", phone_number: "555" },
          products: [],
          searchTerm: "",
          setSearchTerm: () => {},
          addProduct: () => Promise.resolve(),
          updateProductPrice: () => Promise.resolve(),
        }}
      >
        {ui}
      </StoreContext.Provider>
    </MemoryRouter>
  );
}

test("renders Home route", () => {
  wrap(<App />, "/");
  expect(screen.getByText(/Coffee R Us/i)).toBeInTheDocument();
});

test("renders Admin Portal route", () => {
  wrap(<App />, "/admin");
  expect(
    screen.getByRole("heading", { name: /admin portal/i })
  ).toBeInTheDocument();
});
