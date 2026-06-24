function resultChecker(){
    // Get raw input values (strings) to detect empty inputs first
    const engVal = document.getElementById('english').value;
    const mathVal = document.getElementById('maths').value;
    const physVal = document.getElementById('physics').value;
    const chemVal = document.getElementById('chemistry').value;
    const compVal = document.getElementById('computer').value;

    // Check for empty inputs and alert listing missing fields
    const missing = [];
    if (engVal.trim() === '') missing.push('English');
    if (mathVal.trim() === '') missing.push('Maths');
    if (physVal.trim() === '') missing.push('Physics');
    if (chemVal.trim() === '') missing.push('Chemistry');
    if (compVal.trim() === '') missing.push('Computer');

    if (missing.length > 0) {
        alert('Please enter scores for: ' + missing.join(', '));
        return;
    }

    // Now parse numeric values
    let english = Number(engVal);
    let maths = Number(mathVal);
    let physics = Number(physVal);
    let chemistry = Number(chemVal);
    let computer = Number(compVal);

    // calculate the total score
    let totalScore = english + maths + physics + chemistry + computer;

    //Get the average score:
    let averageScore = totalScore / 5;


    //Determine the gradeValues based on the average score:
    if (averageScore >= 70){
        document.getElementById('gradeValue').textContent = 'A';
    }else if(averageScore >= 60){
        document.getElementById('gradeValue').textContent = 'B';   
    }else if(averageScore >= 50){
        document.getElementById('gradeValue').textContent = 'C';
    }else if(averageScore >= 40){
        document.getElementById('gradeValue').textContent = 'D';
    }else if(averageScore >= 35){
        document.getElementById('gradeValue').textContent = 'E';
    }else{
        document.getElementById('gradeValue').textContent = 'F';
    }
    document.getElementById('total').textContent = totalScore;
    document.getElementById('average').textContent = averageScore;

    // =================Check for invalid (negative) scores============//
    if (
        english < 0 ||
        maths < 0 ||
        physics < 0 ||
        chemistry < 0 ||
        computer < 0
    ) {
        alert('Invalid score! Scores cannot be less than 0.');
        return;
    }

    if (
    english < 0 || english > 100 ||
    maths < 0 || maths > 100 ||
    physics < 0 || physics > 100 ||
    chemistry < 0 || chemistry > 100 ||
    computer < 0 || computer > 100
) {
    alert("Invalid score! Please enter values between 0 and 100.");
    return;
}
}