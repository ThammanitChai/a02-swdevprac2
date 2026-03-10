function validateForm(){

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let pets = document.getElementById("pets").value.trim();
    let agree = document.getElementById("agree").checked;

    // check name + phone
    if(name === "" || phone === ""){
        alert("Contact name and phone number cannot be empty");
        return false;
    }

    // check pets number
    if(pets === "" || isNaN(pets) || pets < 0 || pets > 100){
        alert("Number of pets must be between 0 and 100");
        return false;
    }

    // check checkbox
    if(!agree){
        alert("Please acknowledge that submitting this form does not guarantee adoption.");
        return false;
    }

    return true;
}