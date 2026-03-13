const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

// store user and bmi history
let currentUser = "";
let bmiHistory = [];

// login page
app.get("/", (req, res) => {
    res.render("login");
});

// login check
app.post("/login", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    if (username === "admin" && password === "1234") {
        currentUser = username;
        res.render("profile", { user: username });
    } else {
        res.send("Invalid Login <br><a href='/'>Try Again</a>");
    }

});

// profile page
app.get("/profile", (req, res) => {
    res.render("profile", { user: currentUser });
});

// bmi page
app.get("/bmi", (req, res) => {
    res.render("bmi");
});

// bmi calculation
app.post("/bmicalculator", (req, res) => {

    const name = req.body.name;
    const age = req.body.age;
    const gender = req.body.gender;
    const phone = req.body.phone;

    const height = parseFloat(req.body.height);
    const weight = parseFloat(req.body.weight);

    const bmi = weight / (height * height);

    let status = "";
    let diet = "";

    if (bmi < 18.5) {
        status = "Underweight";
        diet = "Eat high calorie foods like milk, eggs and nuts.";
    } 
    else if (bmi < 24.9) {
        status = "Normal";
        diet = "Maintain balanced diet and regular exercise.";
    } 
    else if (bmi < 29.9) {
        status = "Overweight";
        diet = "Reduce junk food and increase physical activity.";
    } 
    else {
        status = "Obese";
        diet = "Follow low calorie diet and consult a doctor.";
    }

    // store history
    bmiHistory.push({
        name: name,
        age: age,
        gender: gender,
        phone: phone,
        height: height,
        weight: weight,
        bmi: bmi.toFixed(2),
        status: status
    });

    res.render("result", {
        bmi: bmi.toFixed(2),
        status: status,
        diet: diet
    });

});

// history page
app.get("/history", (req, res) => {
    res.render("history", { history: bmiHistory });
});

// start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});