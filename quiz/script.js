$(document).ready(function () {

    const quizData = [
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Mark", "None"],
            correct: 0
        },
        {
            question: "Which language is used for styling web pages?",
            options: ["HTML", "CSS", "Java", "Python"],
            correct: 1
        },
        {
            question: "Which library is used for DOM manipulation?",
            options: ["Bootstrap", "jQuery", "React", "Node"],
            correct: 1
        }
    ];

    let currentIndex = 0;
    let score = 0;
    let answers = [];

    function loadQuestion() {
        let q = quizData[currentIndex];
        $("#question").text(q.question);
        $("#opt0").text(q.options[0]);
        $("#opt1").text(q.options[1]);
        $("#opt2").text(q.options[2]);
        $("#opt3").text(q.options[3]);

        $("input[name='answer']").prop("checked", false);

        if (answers[currentIndex] !== undefined) {
            $("input[value='" + answers[currentIndex] + "']").prop("checked", true);
        }

        $("#prev").toggle(currentIndex !== 0);
        $("#next").toggle(currentIndex !== quizData.length - 1);
        $("#submit").toggle(currentIndex === quizData.length - 1);
    }

    loadQuestion();

    $("#next").click(function () {
        let selected = $("input[name='answer']:checked").val();
        if (selected === undefined) {
            alert("Please select an answer");
            return;
        }
        answers[currentIndex] = parseInt(selected);
        currentIndex++;
        loadQuestion();
    });

    $("#prev").click(function () {
        currentIndex--;
        loadQuestion();
    });

    $("#submit").click(function () {
        let selected = $("input[name='answer']:checked").val();
        if (selected === undefined) {
            alert("Please select an answer");
            return;
        }
        answers[currentIndex] = parseInt(selected);

        score = 0;
        for (let i = 0; i < quizData.length; i++) {
            if (answers[i] === quizData[i].correct) {
                score++;
            }
        }

        $("#question-box").hide();
        $(".buttons").hide();
        $("#result").removeClass("d-none");
        $("#score").text(score + " / " + quizData.length);
    });

    $("#restart").click(function () {
        currentIndex = 0;
        score = 0;
        answers = [];
        $("#result").addClass("d-none");
        $("#question-box").show();
        $(".buttons").show();
        loadQuestion();
    });

});
