const jokeel = document.getElementById("joke")

const JokeButton = document.getElementById("getjoke");

async function getJoke(){

    jokeel.textContent = "Loading...."


    try {
        const response = await

        fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();

        jokeel.textContent = data.setup + " - " + data.punchline;
    }

     catch (error) {

        jokeel.textContent = "Oops! could not load a joke"
     }
}

JokeButton.addEventListener("click" , getJoke)