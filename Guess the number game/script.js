secrect_num = 7;
max_attempts = 5;
attempts = 0;
guess = null;
while (guess != secrect_num && attempts < max_attempts){
    guess = Number(prompt("Guess number between 1 to 10 , You have 5 attempts: "))
    if (guess < 1 || guess > 10){
        console.log("Invalid input, try between 1–10");
    }
    if (guess < secrect_num){
        attempts = attempts + 1;
        attempts_left = max_attempts - attempts;
        console.log("Too Low 📉")
        console.log(`You have ${attempts_left} attempts left`)
    }
    else if (guess > secrect_num){
        attempts = attempts + 1;
        attempts_left = max_attempts - attempts;
        console.log("Too High 📈")
        console.log(`You have ${attempts_left} attempts left`)
    }
    else if (guess == secrect_num){
        attempts = attempts + 1;
        attempts_left = max_attempts - attempts;
        console.log("Correct 🎉")
    }
    
}
if (attempts == max_attempts && guess != secrect_num){
    console.log("Game Over ❌ -> The number was 7")
}
else{
    console.log(`You guessed correctly in ${attempts} attempts 🎉`)
}
