
const categories={"Sports": 21, "Animals": 27, "Science & Nature": 17, "History": 23, "Art":25}
/* add event listeners for start & reset buttons here */
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById('startButton').addEventListener('click', setToken);

    
});
document.getElementById('resetButton').addEventListener('click', resetGame);




function startGame() {
    // Disable the start button
    document.getElementById("startButton").disabled = true;
    
    // Enable the reset button
    document.getElementById("resetButton").disabled = false;
  
    // Populate the game board
    populateBoard();
  
    // Reset the score display
    document.getElementById("score").textContent = "0";
  
    // Add event listener to the "submitResponse" button in the modal
    document.getElementById("submitResponse").addEventListener("click", checkResponse);
  }
/*The main thing here is to recreate your loop(s), so they work with the new categories object, and can populate each question div with information that can be passed to the API to request the appropriate question. 
To add the categories in the category divs, you’ll need to use a For In loop.
For each div of class question, you’ll need to add data-* attributes using setAttribute which you’ll later use to make an API call for the question. Specifically, you should include:
data-cat (with category id)
data-difficulty (with difficulty level: “easy” for 10pts, “medium” for 20,30, or 40pts, and “hard” for 50pts)
There are probably a variety of ways to accomplish the above. A couple ideas:
Use a switch statement for the data-difficulty, based on point total.
Can div question ids (e.g. 0, 5, 10, 15…) be mapped to category ids? 
categories[Object.keys(categories)[0]] will give you the first category id.
*/
  function populateBoard() {
    
        // Populate category headers
        const categoryDivs = document.querySelectorAll(".category");
        let categoryIndex = 0;
    
        for (let catName in categories) {
            categoryDivs[categoryIndex].textContent = catName;
            categoryIndex++;
        }
    
        // Populate question values and add event listeners
        const questionDivs = document.querySelectorAll(".question");
        let counter = 0;
    
        questionDivs.forEach((div, index) => {
            // Determine the row number (0-4) and column number (0-4)
            const rowNumber = Math.floor(index / 5);   // 0 for first row, 1 for second row, etc.
            const colNumber = index % 5;               // 0 to 4 for each column
    
            // Get category ID for this column
            const catName = Object.keys(categories)[colNumber];
            const catId = categories[catName];
            
            // Determine point value and difficulty level
            const pointValue = (rowNumber + 1) * 10;
            let difficulty;
            switch (pointValue) {
                case 10:
                    difficulty = "easy";
                    break;
                case 20:
                case 30:
                case 40:
                    difficulty = "medium";
                    break;
                case 50:
                    difficulty = "hard";
                    break;
            }
    
            // Set question text, ID, and data-* attributes
            div.textContent = pointValue;
            div.setAttribute("id", `q${counter}`); // Assign unique ID
            div.setAttribute("data-cat", catId);   // Store category ID
            div.setAttribute("data-difficulty", difficulty); // Store difficulty level
    
            // Add event listener for loading question
            div.addEventListener("click", function() {
                window.localStorage.setItem("currentIndex", this.id);
                loadQuestion();
            });
    
            counter++;
        });
    }
    /* Populate category headers
    const categoryDivs = document.querySelectorAll(".category");
    categoryDivs.forEach((div, index) => {
        div.textContent = categories[index]; // Assign category name
    });

    // Populate question values and add event listeners
    const questionDivs = document.querySelectorAll(".question");
    let counter = 0;

    questionDivs.forEach((div, index) => {
        const rowNumber = Math.floor(index / 5); // Determine which row the question is in
        const pointValue = (rowNumber + 1) * 10;
        div.textContent = pointValue;
        //div.id = `q${counter}`; // Assign unique ID
        div.setAttribute("id", `q${counter}`); // Assign unique ID
        div.addEventListener("click", loadQuestion); // Event listener
        counter++;
    });
    */







/*The main change here is that the API response from loadQuestion should now be passed to this function. 
You’ll need to modify this function so it parses the response as necessary to get the question, answers, and displays them in the modal (answers as radio buttons).
You’ll want to create an array of the answers (three incorrect, and one correct), and shuffle them using the shuffle function above. Make sure you know which one is the correct answer, so it can contain the correct value attribute.
*/

function viewQuestion(response) {
    // Get the modal
    const modal = document.getElementById("qaModal");

    // Get the <span> element that closes the modal
    const closeX = document.getElementsByClassName("close")[0];

    // Display modal
    modal.style.display = "block";

    // When the user clicks on <span> (x), close the modal
    closeX.onclick = function() {
        modal.style.display = "none";
    };

    // Clear any previous question and answers
    const questionContainer = document.getElementById("questionArea");
    const answersContainer = document.getElementById("answerArea");
    questionContainer.innerHTML = ""; 
    answersContainer.innerHTML = "";

    // Parse the API response
    const questionData = response.results[0];
    const questionText = questionData.question;
    const correctAnswer = questionData.correct_answer;
    const incorrectAnswers = questionData.incorrect_answers;

    // Combine and shuffle answers
    let allAnswers = incorrectAnswers.slice();
    allAnswers.push(correctAnswer);
    allAnswers = shuffle(allAnswers);  // Assuming shuffle() is already defined

    // Display question text
    const questionParagraph = document.createElement("p");
    questionParagraph.innerHTML = questionText;
    questionContainer.appendChild(questionParagraph);

    // Generate radio buttons for each answer
    allAnswers.forEach((answer, index) => {
        const answerDiv = document.createElement("div");
        answerDiv.classList.add("answerOption");

        const radioButton = document.createElement("input");
        radioButton.setAttribute("type", "radio");
        radioButton.setAttribute("name", "qa");
        radioButton.setAttribute("value", answer);
        radioButton.setAttribute("id", `answer${index}`);

        const label = document.createElement("label");
        label.setAttribute("for", `answer${index}`);
        label.innerHTML = answer;

        answerDiv.appendChild(radioButton);
        answerDiv.appendChild(label);
        answersContainer.appendChild(answerDiv);
    });

    // Store the correct answer for later checking
    window.localStorage.setItem("correctAnswer", correctAnswer);
    // Create and append the Submit button
    const submitButton = document.createElement("button");
    submitButton.setAttribute("id", "submitResponse");
    submitButton.textContent = "Submit";
    answersContainer.appendChild(submitButton);
    setTimeout(() => {
        const submitButton = document.getElementById("submitResponse");
        if (submitButton) {
            submitButton.addEventListener("click", checkResponse);
        } else {
            console.error("Submit button not found!");
        }
    }, 100);  // Adjust the timing if necessary
}
    /*console.log(this.id)
    // If id is set earlier, saving it to local storage
    window.localStorage.setItem("currentIndex", this.id);


    // Get the modal
    // Not using var makes it global
    modal = document.getElementById("qaModal");

    // Get the <span> element that closes the modal
    var closeX = document.getElementsByClassName("close")[0];

    // Display modal
    modal.style.display = "block";



    // When the user clicks on <span> (x), close the modal
    closeX.onclick = function() {
        modal.style.display = "none";
    } 
        */



function checkResponse() {
    totalScore= parseInt(document.getElementById("score").textContent);
    const questionId = window.localStorage.getItem("currentIndex"); // Get stored question ID
    const selectedOption = document.querySelector('input[name="qa"]:checked'); // Get selected radio button
    const feedbackDiv = document.getElementById("feedback"); // Feedback div
    const scoreSpan = document.getElementById("score"); // Score display

    if (!selectedOption) {
        feedbackDiv.textContent = "Please select an answer."; // No option selected
        feedbackDiv.style.color = "red";
        return;
    }

    const correctAnswer = window.localStorage.getItem("correctAnswer");
    
    const questionDiv = document.getElementById(questionId); // Find the question div
    console.log(questionId);
    if (!questionDiv) {
        console.error("Question div not found.");
        return;
    }

    const questionPoints = parseInt(questionDiv.textContent) || 0; // Get point value

    if (correctAnswer === selectedOption.value) {
        feedbackDiv.textContent = "Correct!";
        feedbackDiv.style.color = "green";
        totalScore += questionPoints; // Add points
        
    } else {
        feedbackDiv.textContent = `Incorrect! The correct answer is: ${correctAnswer}`;
        feedbackDiv.style.color = "red";
        totalScore -= questionPoints; // Subtract points
    }
    

    // Update total score display
    scoreSpan.textContent = totalScore;
    // Close the modal after submitting the answer
    const modal = document.getElementById("qaModal");
    modal.style.display = "none";


    // Remove text (point value) from question div
    questionDiv.textContent = "";

    // Remove event listener so question can't be clicked again
    questionDiv.replaceWith(questionDiv.cloneNode(true)); // Clones the div, removing all listeners

   
}

function resetGame() {
    // Reset total score to zero
    totalScore = 0;
    document.getElementById("score").textContent = totalScore;

    // Get all question divs
    const questionDivs = document.querySelectorAll(".question");

    questionDivs.forEach(div => {
        div.removeAttribute("id"); // Remove unique IDs
        div.removeEventListener("click", viewQuestion); // Remove event listeners by cloning
        div.innerHTML = ""; // Clear text

    });
    const categoryDivs = document.querySelectorAll(".category");

    categoryDivs.forEach(div => {
        div.removeAttribute("id"); // Remove unique IDs
        div.removeEventListener("click", categories); // Remove event listeners by cloning
        div.innerHTML = ""; // Clear text

    });

    // Disable reset button, enable start button
    document.getElementById("resetButton").disabled = true;
    document.getElementById("startButton").disabled = false;

    // Display reset message
    document.getElementById("feedback").textContent = "Click Start to begin.";
}
/* Using jQuery AJAX, query the Open Trivia DB API to get a session token, as described here: https://opentdb.com/api_config.php (click API Documentation)
Since this is asynchronous, you’ll want to update your event handler for startButton to point to this, and then call startGame from the “done” portion once the response is received.
Store the session token using window.localStorage.setItem, so you can refer to it later when making API calls for questions.
Consider other user feedback you could include in this function, prior to the AJAX call. What would be useful to the user in case the call takes a while?
*/
function getToken(){
    console.log("getToken() called");
    $.ajax({
        url: "https://opentdb.com/api_token.php?command=request",
        method: "GET",
        success: function(response){
            console.log("Token from API:", response.token); 
            window.localStorage.setItem("token", response.token);
            startGame();
        },
        error: function(xhr, status, error) {
            console.error("AJAX Error:", status, error); // Log AJAX errors
        }
    });
}
function setToken(){
    const token = window.localStorage.getItem("token");
    if(token){
        startGame();
        console.log("Token exists");
        console.log("Retrieved Token:", token);
    } else {
        getToken();
    }
}
function getNewToken() {
    $.ajax({
        url: "https://opentdb.com/api_token.php?command=request",
        method: "GET",
        success: function(response){
            console.log("New Token:", response.token);
            window.localStorage.setItem("token", response.token);
        }
    });
}
/*The purpose of this function is to take the parameters of the clicked box (e.g. Art for 10), query the Open Trivia DB API for the question and answers, populate the modal with the questions and answers (as radio buttons), and then call the viewQuestion function, sending the API response to it as an argument.
Since loading the question is required to view the question, change the event handler for each question box so it calls this function.
Prior to making the AJAX call to the API, this function will need to get details about what kind of question to ask (e.g. category id, difficulty level) from the clicked box. See the changes in populateBoard below for more information.
Since this function will now be called before viewQuestion, setting the localStorage currentIndex should be moved here from the viewQuestion function.
Since calling the API can be a little slow at times, update the feedback to the user while the API call is being made.
*/
function loadQuestion() {
    // Get the ID of the clicked question box
    const questionId = window.localStorage.getItem("currentIndex");
    const questionDiv = document.getElementById(questionId);
    
    // Get the category ID and difficulty level from data attributes
    const catId = questionDiv.getAttribute("data-cat");
    const difficulty = questionDiv.getAttribute("data-difficulty");

    // Get the stored session token
    let token = window.localStorage.getItem("token");
    

    // If no token is stored, get a new one
    if (!token) {
        getNewToken();
        token = window.localStorage.getItem("token");
    }

    // Construct the API request URL
    const url = `https://opentdb.com/api.php?amount=1&category=${catId}&difficulty=${difficulty}&token=${token}`;
    
    // Update feedback to show loading message
    document.getElementById("feedback").textContent = "Loading question...";


    // Fetch question data from API
    fetch(url)
        .then(response => {
            if (response.status === 429) {
                throw new Error("Too many requests. Please wait a moment.");
            }
            return response.json();
        })
        .then(data => {
            console.log(data); 
            if (data.response_code === 0) {
                // Successful response
                viewQuestion(data); // Pass the API response to viewQuestion
            } else if (data.response_code === 4) {
                // Token expired, get a new one and try again
                console.log("Token expired. Getting a new one...");
                getNewToken();
                loadQuestion(); // Retry loading the question with a new token
            } else if (data.response_code === 3) { // Invalid token
                console.log("Invalid token. Requesting a new one...");
                window.localStorage.removeItem("token");
                getNewToken();
                loadQuestion(); // Retry with the new token
            }
            else {
                throw new Error("Failed to load question. Please try again.");
            }
        })
        .catch(error => {
            console.error(error);
            document.getElementById("feedback").textContent = error.message;
        });
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1)); // random index from 0 to i
  
      // swap elements array[i] and array[j]
      // we use "destructuring assignment" syntax to achieve that
      // you'll find more details about that syntax in later chapters
      // same can be written as:
      // let t = array[i]; array[i] = array[j]; array[j] = t
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
    
