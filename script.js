const startBtn = document.getElementById("startBtn");
const container = document.getElementById("container");
let quizContainer = document.getElementById("quizContainer");
let nextBtn;

startBtn.addEventListener("click", () => {
    container.style.display = "block";
    startBtn.style.display = 'none'
});

const questions = [
    {
        id: 1,
        que: "When you make a mistake at work, what is your first thought?",
        ans: [
            { txt: "It's okay, I will fix it.", score: 1 },
            { txt: "Why am I always making mistakes?", score: 3 },
            { txt: "People will think I'm not good enough.", score: 4 },
            { txt: "I can never do anything right.", score: 5 }
        ]
    },
    {
        id: 2,
        que: "How often do you replay conversations in your head?",
        ans: [
            { txt: "Rarely", score: 1 },
            { txt: "Sometimes", score: 3 },
            { txt: "Often", score: 4 },
            { txt: "Always", score: 5 }
        ]
    },
    {
        id: 3,
        que: "When you receive a text message, how do you feel if the reply is late?",
        ans: [
            { txt: "No problem, they are busy.", score: 1 },
            { txt: "Maybe they are upset with me.", score: 3 },
            { txt: "They probably hate me now.", score: 4 },
            { txt: "I'm sure I did something wrong.", score: 5 }
        ]
    },
    {
        id: 4,
        que: "Before going to sleep, what do you usually think about?",
        ans: [
            { txt: "I plan for tomorrow calmly.", score: 1 },
            { txt: "I think about some unfinished tasks.", score: 3 },
            { txt: "I replay all my mistakes.", score: 4 },
            { txt: "I overanalyze everything that happened today.", score: 5 }
        ]
    },
    {
        id: 5,
        que: "When facing a new challenge, how do you react?",
        ans: [
            { txt: "Excited to learn.", score: 1 },
            { txt: "A bit nervous but okay.", score: 3 },
            { txt: "Very anxious and doubtful.", score: 4 },
            { txt: "I avoid it because I'm scared to fail.", score: 5 }
        ]
    },
    {
        id: 6,
        que: "How do you feel when someone doesn’t like your opinion?",
        ans: [
            { txt: "It's okay, everyone has their view.", score: 1 },
            { txt: "I wonder why they disagree.", score: 3 },
            { txt: "I feel like they don’t respect me.", score: 4 },
            { txt: "I start doubting my own opinion.", score: 5 }
        ]
    },
    {
        id: 7,
        que: "Do you often compare yourself to others?",
        ans: [
            { txt: "No, I focus on myself.", score: 1 },
            { txt: "Sometimes, but not too much.", score: 3 },
            { txt: "Quite often.", score: 4 },
            { txt: "All the time, I feel behind.", score: 5 }
        ]
    },
    {
        id: 8,
        que: "When something goes wrong, what is your first reaction?",
        ans: [
            { txt: "It happens, I will fix it.", score: 1 },
            { txt: "Maybe it was my fault.", score: 3 },
            { txt: "I think about it for hours.", score: 4 },
            { txt: "I can’t stop blaming myself.", score: 5 }
        ]
    },
    {
        id: 9,
        que: "How often do you think about the future?",
        ans: [
            { txt: "I plan normally without stress.", score: 1 },
            { txt: "Sometimes I worry about it.", score: 3 },
            { txt: "I overthink what could go wrong.", score: 4 },
            { txt: "I'm always anxious about future problems.", score: 5 }
        ]
    },
    {
        id: 10,
        que: "How do you feel when making decisions?",
        ans: [
            { txt: "Confident and quick.", score: 1 },
            { txt: "I think a little before deciding.", score: 3 },
            { txt: "I take too long and doubt myself.", score: 4 },
            { txt: "I overthink so much, I avoid deciding.", score: 5 }
        ]
    },
    {
        id: 11,
        que: "How do you react when plans change suddenly?",
        ans: [
            { txt: "I adapt easily.", score: 1 },
            { txt: "I feel slightly uncomfortable.", score: 3 },
            { txt: "I get anxious and stressed.", score: 4 },
            { txt: "I feel completely out of control.", score: 5 }
        ]
    },
    {
        id: 12,
        que: "Do you check your phone often for notifications?",
        ans: [
            { txt: "No, only when needed.", score: 1 },
            { txt: "Sometimes when I’m bored.", score: 3 },
            { txt: "Quite often, just in case.", score: 4 },
            { txt: "All the time, I can’t stop checking.", score: 5 }
        ]
    },
    {
        id: 13,
        que: "How do you feel when someone cancels plans?",
        ans: [
            { txt: "No problem, it happens.", score: 1 },
            { txt: "A little disappointed.", score: 3 },
            { txt: "I wonder if they don't like me.", score: 4 },
            { txt: "I feel like they hate me now.", score: 5 }
        ]
    },
    {
        id: 14,
        que: "When you start a new project, what’s on your mind?",
        ans: [
            { txt: "I’m excited to begin.", score: 1 },
            { txt: "I hope it goes well.", score: 3 },
            { txt: "What if I fail?", score: 4 },
            { txt: "I overthink every possible mistake.", score: 5 }
        ]
    },
    {
        id: 15,
        que: "How often do you seek reassurance from others?",
        ans: [
            { txt: "Rarely.", score: 1 },
            { txt: "Sometimes.", score: 3 },
            { txt: "Quite often.", score: 4 },
            { txt: "Always, I need confirmation.", score: 5 }
        ]
    },
    {
        id: 16,
        que: "Do you ever doubt if people really like you?",
        ans: [
            { txt: "No, I trust my friends.", score: 1 },
            { txt: "Sometimes I wonder.", score: 3 },
            { txt: "Often, I feel unsure.", score: 4 },
            { txt: "Always, I doubt everyone.", score: 5 }
        ]
    },
    {
        id: 17,
        que: "When you send a message and don’t get a reply, what do you think?",
        ans: [
            { txt: "They are probably busy.", score: 1 },
            { txt: "Maybe they are upset.", score: 3 },
            { txt: "They are ignoring me on purpose.", score: 4 },
            { txt: "I did something wrong for sure.", score: 5 }
        ]
    },
    {
        id: 18,
        que: "How often do you think about past mistakes?",
        ans: [
            { txt: "Rarely.", score: 1 },
            { txt: "Sometimes.", score: 3 },
            { txt: "Often.", score: 4 },
            { txt: "Always, I can’t move on.", score: 5 }
        ]
    },
    {
        id: 19,
        que: "When you meet new people, how do you feel?",
        ans: [
            { txt: "Confident and open.", score: 1 },
            { txt: "A little shy at first.", score: 3 },
            { txt: "Very nervous about impressions.", score: 4 },
            { txt: "Overthink every word I say.", score: 5 }
        ]
    },
    {
        id: 20,
        que: "Do you feel the need to plan everything perfectly?",
        ans: [
            { txt: "No, I go with the flow.", score: 1 },
            { txt: "I plan a little.", score: 3 },
            { txt: "I plan a lot and get stressed.", score: 4 },
            { txt: "I can’t relax unless everything is perfect.", score: 5 }
        ]
    }
];





let currentQuestionIndex = 0;
let totalScore = 0;
let score;

function startQuiz() {

    quizContainer.innerHTML = `
        <h2 class="ques">${currentQuestionIndex + 1} / ${questions.length} ${questions[currentQuestionIndex].que}</h2>
        <div class="answers">
            <button class="ans">${questions[currentQuestionIndex].ans[0].txt}</button>
            <button class="ans">${questions[currentQuestionIndex].ans[1].txt}</button>
            <button class="ans">${questions[currentQuestionIndex].ans[2].txt}</button>
            <button class="ans">${questions[currentQuestionIndex].ans[3].txt}</button>
        </div>

        <button class="next" id="nextBtn">Next</button>
    `;

    const nextBtn = document.getElementById("nextBtn")
    const answers = document.querySelectorAll(".ans")
    nextBtn.style.display = 'none'

    answers.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            answers.forEach(b => {
                b.style.backgroundColor = ""; 
            });

            btn.style.backgroundColor = "rgb(31, 2, 10)";
            answers.forEach(btn => btn.classList.add("disabled"));
            nextBtn.style.display = 'block'

            let choosecScore = questions[currentQuestionIndex].ans[index];
            score = choosecScore.score;
        });
    });

    
    nextBtn.addEventListener("click", handleNext);

}


function handleNext() {
    currentQuestionIndex++;
    totalScore += score;
    if (currentQuestionIndex < questions.length) {
        startQuiz()
    } else {
        showResult();
    }
};

function showResult() {
    resultAnalysis(totalScore);
    quizContainer.innerHTML = `
        <h2 class="ques">Your Score Is ${totalScore}</h2>
        <h2 class="ques">${msg}</h2>
        <button class="next" id="restart">Play Again</button>
    `;

    const restartBtn = document.getElementById("restart");
    restartBtn.style.display = "block";
    restartBtn.addEventListener("click", () => {
        currentQuestionIndex = 0;
        totalScore = 0;
        score;

        startQuiz();
    })
};


let msg ="";
function resultAnalysis(totalScore){

    if(totalScore <= 40){
        msg = '(You handle stress well).'
    }else if(totalScore <= 60){
        msg = '(Mild Overthinking).'
    }else if (totalScore <= 80){
        msg = "(Significant Overthinking)."
    }else{
        msg = "(High Overthinking & Anxiety Risk)."
    }

    return msg;
}


startQuiz();


