const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.get("/api/jokes", (req, res) => {
    const jokes = 
   [
      {
        "idx": 1,
        "title": "Why did the scarecrow win an award?",
        "joke": "Because he was outstanding in his field!"
      },
      {
        "idx": 2,
        "title": "Why don’t programmers like nature?",
        "joke": "It has too many bugs."
      },
      {
        "idx": 3,
        "title": "Why was the computer cold?",
        "joke": "Because it left its Windows open."
      },
      {
        "idx": 4,
        "title": "Why did the math book look sad?",
        "joke": "Because it had too many problems."
      },
      {
        "idx": 5,
        "title": "Why do Java developers wear glasses?",
        "joke": "Because they can’t C#."
      },
      {
        "idx": 6,
        "title": "Why was the JavaScript developer sad?",
        "joke": "Because he didn’t Node how to Express himself."
      },
      {
        "idx": 7,
        "title": "Why did the bicycle fall over?",
        "joke": "Because it was two-tired."
      },
      {
        "idx": 8,
        "title": "Why can’t your nose be 12 inches long?",
        "joke": "Because then it would be a foot."
      },
      {
        "idx": 9,
        "title": "Why did the student eat his homework?",
        "joke": "Because the teacher said it was a piece of cake."
      },
      {
        "idx": 10,
        "title": "Why don’t skeletons fight each other?",
        "joke": "Because they don’t have the guts."
      }
    ]
    res.json(jokes);
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});