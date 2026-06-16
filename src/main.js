//1. If the length of the input is greater than or equal to 8, return true
//2. If the length of the input is less than 8, return false
//3. If no input , return false
//4. If the input contains uppercase letters, return true
//5. If the input does not have uppercase letters, return false 



export function isLengthGreaterOrEqualTo8(password) {

    
    if (password.length === 8) {
        return false
    }
    
    if (!/[A-Z]/.test(password)) {
        return false
    }
    if (password === "") {
        return false
    }
    if (password.length >= 8) {
        return true
    } else {
        return false
    }

    /*if (/[A-Z]/.test(password)) {
        return true
    } else {
        return false
    }*/
}

// Grade Calculator Function
export function calculateGrade(prelim, midterm, finals, lab) {

    if (prelim === undefined || midterm === undefined || finals === undefined || lab === undefined) {
        return "INC";
    }

    const totalScore = prelim + midterm + finals + lab;

     
    if (totalScore >= 98 && totalScore <= 100) 
        return "1.0";

    if (totalScore >= 95 && totalScore < 98)   
        return "1.25";

    if (totalScore >= 92 && totalScore < 95)   
        return "1.50";

    if (totalScore >= 89 && totalScore < 92)   
        return "1.75";

    if (totalScore >= 86 && totalScore < 89)   
        return "2.0";

    if (totalScore >= 83 && totalScore < 86)   
        return "2.25";

    if (totalScore >= 80 && totalScore < 83)   
        return "2.50";

    if (totalScore >= 77 && totalScore < 80)   
        return "2.75";
    
    if (totalScore >= 75 && totalScore < 77)   
        return "3.0";
    
    
    if (totalScore < 75 && totalScore >= 50)  
         return "5.0"; 
           return "INC"; 
}
