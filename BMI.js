const feet = document.getElementById("feet");
const inches = document.getElementById("inches");
const weight = document.getElementById("weight");
const result = document.getElementById("result");
const bmiMeter = document.querySelector(".bmi-meter");
const needle = document.getElementById("needle");
const bmiText = document.getElementById("bmiText");

let animation;

function calculator(){
     if(feet.value == "" && inches.value == "" && weight.value == ""){

        result.textContent = "Please enter the required details";
         bmiMeter.style.display = "none";
    }

    else if(feet.value == "" && inches.value == ""){

        result.textContent = "Please enter height details";
        bmiMeter.style.display = "none";
    }

    else if(feet.value == "" && weight.value == ""){

        result.textContent = "Please enter feet and weight";
        bmiMeter.style.display = "none";
    }

    else if(inches.value == "" && weight.value == ""){

        result.textContent = "Please enter inches and weight";
        bmiMeter.style.display = "none";
    }

    else if(feet.value == ""){

        result.textContent = "Please enter feet";
        bmiMeter.style.display = "none";
    }

    else if(inches.value == ""){

        result.textContent = "Please enter inches";
        bmiMeter.style.display = "none";
    }

    else if(weight.value == ""){

        result.textContent = "Please enter weight";
        bmiMeter.style.display = "none";
    }
    else {
   
        let totalInches =(Number(feet.value) * 12) + Number(inches.value);

        let heightMeters = totalInches * 0.0254;

        let bmi = Number(weight.value) / (heightMeters * heightMeters);

        let bmiValue = Number(bmi.toFixed(1));

        let status = "";

if (bmiValue < 18.5) {
    status = "Underweight";
} 
else if (bmiValue < 25) {
    status = "Normal";
} 
else if (bmiValue < 30) {
    status = "Overweight";
} 
else {
    status = "Obese";
}

result.textContent = `Your BMI is ${bmiValue} (${status})`;

bmiText.textContent =`${bmiValue} • ${status}`;

bmiMeter.style.display = "block";

let angle;

if (bmiValue < 18.5) {

    angle = -90 + ((bmiValue - 10) / 8.5) * 30;

    if (angle < -90) {
        angle = -90;
    }
}

else if (bmiValue < 25) {

    angle = -60 + ((bmiValue - 18.5) / 6.5) * 45;
}

else if (bmiValue < 30) {

    angle = -15 + ((bmiValue - 25) / 5) * 45;
}

else {

    let cappedBMI = bmiValue;

    if (cappedBMI > 40) {
        cappedBMI = 40;
    }

    angle = 30 + ((cappedBMI - 30) / 10) * 60;
}

let currentAngle = -90;

needle.style.transform = `translateX(-50%) rotate(-90deg)`;

clearInterval(animation);

animation = setInterval(() => {

    if(currentAngle >= angle){

        clearInterval(animation);
    }

    else{

        currentAngle++;

        needle.style.transform = `translateX(-50%) rotate(${currentAngle}deg)`;
    }

}, 10);
    }
}
