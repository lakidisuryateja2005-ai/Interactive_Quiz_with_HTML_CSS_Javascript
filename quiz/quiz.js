let questions=[
    {
        question:"1.Which is the largest planet in our solar system?",
        options:["A.Earth","B.Jupiter","C.Mars","D.Venus"],
        correctOption:"B"
    },
    {
        question:"2.Who is known as the Father of Computers?",
        options:["A.Charles Babbage","B.Alan Turing","C.Bill Gates","D.Steve Jobs"],
        correctOption:"A"
    },
    {
        question:"3.What is the capital of India?",
        options:["A.Mumbai","B.Chennai","C.New Delhi","D.Hyderabad"],
        correctOption:"C"
    },
    {
        question:"4.Which language is used for web development?",
        options:["A.HTML","B.CSS","C.JavaScript","D.All of these"],
        correctOption:"D"
    },
    {
        question:"5.How many days are there in a leap year?",
        options:["A.365","B.366","C.364","D.360"],
        correctOption:"B"
    },
    {
        question:"6.Which company developed Java?",
        options:["A.Microsoft","B.Sun Microsystems","C.Google","D.Apple"],
        correctOption:"B"
    },
    {
        question:"7.What is the chemical symbol for Gold?",
        options:["A.Ag","B.Go","C.Au","D.Gd"],
        correctOption:"C"
    },
    {
        question:"8.Which data structure follows FIFO?",
        options:["A.Stack","B.Queue","C.Tree","D.Graph"],
        correctOption:"B"
    },
    {
        question:"9.Which is the fastest among these?",
        options:["A.RAM","B.Hard Disk","C.Cache Memory","D.DVD"],
        correctOption:"C"
    },
    {
        question:"10.How many bits are in one byte?",
        options:["A.4","B.8","C.16","D.32"],
        correctOption:"B"
    }
];
let presentQuestionIndex=0;
let score=0;
function displayQuestions(){
    let q=questions[presentQuestionIndex];
    document.getElementById("question").textContent=q.question;
    const buttons=document.querySelectorAll("button");
    buttons.forEach((button,index)=>{
        button.textContent=q.options[index];
    });
}
function checkAnswer(option){
    const correctAnswer=questions[presentQuestionIndex].correctOption;
    if(option==correctAnswer){
        score++;
    }
    presentQuestionIndex++;
    if(presentQuestionIndex<questions.length){
        displayQuestions();
    }else{
        displayResult();
    }
}
function displayResult(){
    document.getElementById("result").style.display="block";
    document.getElementById("score").textContent=score+"/"+questions.length;
}
displayQuestions();