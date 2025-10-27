let results = document.getElementById("results")
let age = document.getElementById("age");
let submitbtu = document.getElementById("submitbtu");
submitbtu.addEventListener("click", ()=> {
    console.log();
    if (age.value >= 25) {
        results.removeAttribute("hidden")
        results.innerText = "You are at the right age to get married";
        results.style.color = "green";
        age.value = ''
        let ulterance = new SpeechSynthesisUtterance("You are at the right age to get married");
        speechSynthesis.speak(ulterance)
        
    }
    else{
        results.removeAttribute("hidden")
        results.innerText = "You have not reached the age to get married yet";
        results.style.color = "red";
        age.value = ''
        let ulterance = new SpeechSynthesisUtterance("You have not reached the age to get married yet");
        speechSynthesis.speak(ulterance);
    }

});