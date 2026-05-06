import express from "express";
import cors from "cors";
import people from "./db.js";

const app = express();
app.use(cors());
//app.use(express.static("public"));
app.use(express.urlencoded({extended: false}));
app.use(express.json());
const PORT = 3000;

app.get("/personas", (req, res) =>{
    res.send({people: people})
})

app.post("/nueva-persona", (req, res) => {
    //const data = req.body;

    const nuevaPersona = {
    name: req.body.name,
    surname: req.body.surmane,
    age: req.body.age
    }
    
    people.push(data)
    res.redirect("http://127.0.0.1:5500/M2_4/app/index.html")
})

app.put("/modificar-persona", (req, res)=>{
    const modifiedPerson = req.body

    for(let i= 0; i < people.length; i++){
        if(modifiedPerson.name === people[i].name){
            people[i].surname = modifiedPerson.surname;
            people[i].age = modifiedPerson.age;
        }
    }
    res.send(people)
})

app.delete("/borrar-persona", (req, res)=> {
    const personDeleted = req.body

    for(let i= 0; i < people.length; i++){
        if(personDeleted.name === people[i].name){
            people.splice(i, 1)
        }
    }
    send.res(people)
})

app.listen(process.env.PORT || 3000)