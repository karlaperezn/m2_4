fetch("http://localhost:3000/personas")
  .then((res) => res.json())
  .then((data) => {
    data.people.forEach((person) => {
      document.getElementById("list-people").innerHTML +=
        `<div class="cardPerson">
                        <h3>${person.name}</h3>
                        <p>Apellido: ${person.surname}</p>
                        <p>Edad: ${person.age}</p>
                    </div>`;
    });
  });

function modificarPersona() {
  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const age = document.getElementById("age").value;
  const data = {
    name: name,
    surname: surname,
    age: age,
  };

  fetch("http://localhost:3000/modificar-persona", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("list-people").innerHTML = ""
        data.forEach((person) => {
        document.getElementById("list-people").innerHTML +=
          `<div class="cardPerson">
                <h3>${person.name}</h3>
                <p>Apellido: ${person.surname}</p>
                <p>Edad: ${person.age}</p>
          </div>`;
      });
    });
}

function deletePerson() {
  const name = document.getElementById("delete-name").value;
  const data = {name: name};

  fetch("http://localhost:3000/borrar-persona", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("list-people").innerHTML = ""
        data.forEach((person) => {
        document.getElementById("list-people").innerHTML +=
          `<div class="cardPerson">
                <h3>${person.name}</h3>
                <p>Apellido: ${person.surname}</p>
                <p>Edad: ${person.age}</p>
          </div>`;
      });
    });
}