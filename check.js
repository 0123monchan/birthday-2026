function checkPassword(correctAnswer, nextPage){
    const input =
    document.getElementById("password").value;

    if (input.trim().toLowerCase()===correctAnswer){
        window.location.href=nextPage;
    }
    else{
        document.getElementById("error").textContent="答えが違うよ！"
    }
}