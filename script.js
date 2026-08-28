const container = document.querySelector("#userContainer");

async function fetchUser() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")

        const users = await response.json();

        console.log(users);
        displayUsers(users);
        

    } catch (error) {
        console.log("error");
         
    }
}
fetchUser();

function displayUsers(users) {
    users.forEach((user) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML=`
             <h3>${user.name}</h3>
            <p><strong>email:</strong>${user.email}</p>
            <p><strong>phone:</strong>${user.phone}</p>
            <p><strong>city:</strong>${user.address.city}</p>
            <p><strong>company:</strong>${user.company.name}</p> `

        container.appendChild(card);
       
    });
}