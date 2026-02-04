// create unit tests for calculator.js using Jest and Copilot
import { add, subtract, multiply, divide } from './calculator';

describe('calculator utility functions', () => {
    describe('add', () => {
        it('should return the sum of two positive numbers', () => {
            expect(add(2, 3)).toBe(5);
        });

        it('should return the sum of two negative numbers', () => {
            expect(add(-2, -3)).toBe(-5);
        });

        it('should return the sum when one number is zero', () => {
            expect(add(0, 5)).toBe(5);
        });
    });

    describe('subtract', () => {
        it('should return the difference of two positive numbers', () => {
            expect(subtract(5, 3)).toBe(2);
        });

        it('should return the difference of two negative numbers', () => {
            expect(subtract(-5, -3)).toBe(-2);
        });

        it('should return the difference when subtracting zero', () => {
            expect(subtract(5, 0)).toBe(5);
        });
    });

    describe('multiply', () => {
        it('should return the product of two positive numbers', () => {
            expect(multiply(2, 3)).toBe(6);
        });

        it('should return the product of a positive and a negative number', () => {
            expect(multiply(-2, 3)).toBe(-6);
        });

        it('should return zero when multiplying by zero', () => {
            expect(multiply(5, 0)).toBe(0);
        });
    });

    describe('divide', () => {
        it('should return the quotient of two positive numbers', () => {
            expect(divide(6, 3)).toBe(2);
        });

        it('should return the quotient of two negative numbers', () => {
            expect(divide(-6, -3)).toBe(2);
        });

        it('should return a negative quotient when dividing a negative by a positive', () => {
            expect(divide(-6, 3)).toBe(-2);
        });

        it('should throw an error when dividing by zero', () => {
            expect(() => divide(5, 0)).toThrow("Division by zero is not allowed.");
        });

        it('should handle floating point division', () => {
            expect(divide(7, 2)).toBeCloseTo(3.5);
        });
    });
});