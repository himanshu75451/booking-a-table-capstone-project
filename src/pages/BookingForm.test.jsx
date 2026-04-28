import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router";
import { BookingForm } from "./BookingForm";

// Mock the window.alert to avoid error logs in the console during tests
vi.spyOn(window, "alert").mockImplementation(() => {});

describe("BookingForm Component", () => {
    it("renders the booking form with all fields", () => {
        render(
            <MemoryRouter>
                <BookingForm />
            </MemoryRouter>
        );

        // Check for headings
        expect(screen.getByText("Make a Reservation")).toBeInTheDocument();

        // Check for input fields
        expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Phone Number/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Time/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Number of Diners/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Special Requests/i)).toBeInTheDocument();

        // Check for submit button
        expect(screen.getByRole("button", { name: /Confirm Reservation/i })).toBeInTheDocument();
    });

    it("allows the user to type into form fields", () => {
        render(
            <MemoryRouter>
                <BookingForm />
            </MemoryRouter>
        );

        const nameInput = screen.getByLabelText(/Full Name/i);
        fireEvent.change(nameInput, { target: { value: "John Doe" } });
        expect(nameInput.value).toBe("John Doe");

        const phoneInput = screen.getByLabelText(/Phone Number/i);
        fireEvent.change(phoneInput, { target: { value: "555-1234" } });
        expect(phoneInput.value).toBe("555-1234");
        
        const dateInput = screen.getByLabelText(/Date/i);
        fireEvent.change(dateInput, { target: { value: "2026-12-25" } });
        expect(dateInput.value).toBe("2026-12-25");
    });

    it("handles form submission", () => {
        const { container } = render(
            <MemoryRouter>
                <BookingForm />
            </MemoryRouter>
        );

        const nameInput = screen.getByLabelText(/Full Name/i);
        fireEvent.change(nameInput, { target: { value: "Jane Smith" } });

        const form = container.querySelector("form");
        fireEvent.submit(form);

        // Expect alert to have been called because we mocked it
        expect(window.alert).toHaveBeenCalledWith("Reservation submitted successfully!");
        
        // Ensure form clears up
        expect(nameInput.value).toBe("");
    });
});
