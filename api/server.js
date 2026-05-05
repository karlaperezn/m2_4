let express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
//app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
const PORT = 3000;

const people = [
    {
        "name": "Fernando",
        "surname": "Fernandez",
        "age": 19 ,
    },
    {
        "name": "Hernando",
        "surname": "Hernandez",
        "age": 25,
    },
    {
        "name": "María",
        "surname": "Ramírez",
        "age": 39,
    },
    {
        "name": "Pedro",
        "surname": "Santana",
        "age": 45,
    },
    {
        "name": "Juan Pablo",
        "surname": "Duarte",
        "age": 60,
    }
]

app.get("/personas", (req, res) =>{
    res.send(people)
})


app.listen(process.env.PORT || 3000)