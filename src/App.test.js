// App.test.js
import { render, screen } from "@testing-library/react"
import { Provider } from "react-redux"
import { store } from "./store/store"
import { MemoryRouter } from "react-router-dom"
import App from "./App"

test("renders navigation bar with Logo", () => {
  render(
    <Provider store={store}>
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </Provider>
  )

  const logoElement = screen.getByText(/Logo/i)
  expect(logoElement).toBeInTheDocument()
})

test("renders Home page by default", () => {
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    </Provider>
  )

  // adjust this based on what you render on Home
  const homeElement = screen.getByText(/Featured Products/i)
  expect(homeElement).toBeInTheDocument()
})

test("navigates to Cart page", () => {
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/cart"]}>
        <App />
      </MemoryRouter>
    </Provider>
  )

  // adjust this based on what you render in Cart.jsx
  const cartElement = screen.getByText(/Cart/i)
  expect(cartElement).toBeInTheDocument()
})
