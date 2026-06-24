function calculateAge() {

    let dob = document.getElementById("dob").value;

    if(!dob){
        alert("Please select your Date of Birth");
        return;
    }

    let birthDate = new Date(dob);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if(days < 0){
        months--;
        let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if(months < 0){
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML =
        years + " Years, " +
        months + " Months, " +
        days + " Days";

    document.getElementById("resultBox").style.display = "block";
}

function resetForm(){
    document.getElementById("dob").value = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("resultBox").style.display = "none";
}