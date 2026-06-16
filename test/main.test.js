import { expect, test , describe, it } from 'vitest';

import { isLengthGreaterOrEqualTo8 , calculateGrade} from '../src/main.js';

describe("PasswordValidator", () => {

it('should greater and equal to 8, return true', () => {

    let password = "Password213"

    let result = isLengthGreaterOrEqualTo8(password)

    expect(result).toBe(true)
})

it('should length of the input is less than 8, return false', () => {

    let password = "vpassword123"

    let result = isLengthGreaterOrEqualTo8(password)

    expect(result).toBe(false)
})

it('if no input, return false', () => {

    let password = "" 

    let result = isLengthGreaterOrEqualTo8(password)

    expect(result).toBe(false)
})

it('if the input contains uppercase letters, return true', () => {

    let password = "Password123"

    let result = isLengthGreaterOrEqualTo8(password)

    expect(result).toBe(true)
})

it('if the input does not have uppercase letters, return false', () => {

    let password = "vpassword123"

    let result = isLengthGreaterOrEqualTo8(password)

    expect(result).toBe(false)
})

})


describe("GradeCalculator", () => {

    it('should return 1.25 when total score is 95', () => {
        // Arrange
        let prelim = 15;
        let midterm = 10;
        let finals = 50;
        let lab = 20;

        // Act
        let result = calculateGrade(prelim, midterm, finals, lab); 

        // Assert
        expect(result).toBe("1.25");
    });

    it('should return 1.0 when total score is 100', () => {
        // Arrange
        let prelim = 20;
        let midterm = 20;
        let finals = 40;
        let lab = 20;

        // Act
        let result = calculateGrade(prelim, midterm, finals, lab); 

        // Assert
        expect(result).toBe("1.0");
    });

    it('should return 5.0 when total score is below 75', () => {
        // Arrange
        let prelim = 10;
        let midterm = 10;
        let finals = 30;
        let lab = 10;

        // Act
        let result = calculateGrade(prelim, midterm, finals, lab); 

        // Assert
        expect(result).toBe("5.0");
    });

});