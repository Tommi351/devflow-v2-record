import {Button} from "@/components/ui/button";
import {fireEvent, render, screen} from "@testing-library/react";

describe("Button Component - TDD Approach", () => {
    it("Should render the button with text", () => {
       render(<Button>Click Me</Button>);

       const button = screen.getByRole('button');

       expect(button).toBeInTheDocument();
       expect(button).toHaveTextContent('Click Me');
   })

    it("should call the onClick function when the button is clicked", () => {
        const mockOnClick = jest.fn();

        fireEvent.click(screen.getByText("Click me"));

        render(<Button onClick={mockOnClick}>Click me</Button>);

        expect(mockOnClick).toHaveBeenCalled();
    })

    it("should render the button with the correct variant", () => {
        render(<Button variant="destructive">Click me</Button>);

        expect(screen.getByText('Click me')).toHaveClass("bg-red-500");
    })

    it("should render the button with the correct disabled state", () => {
       render(<Button disabled>Click me</Button>);

        expect(screen.getByText("Click me")).toHaveAttribute("disabled");
    })
})