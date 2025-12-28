let err = [];
let para = document.createElement("p");

document.getElementById("form").addEventListener("submit", async(event) => {
    event.preventDefault();
    err = [];
    para.remove();

    var username = document.getElementById("username").value;
    var family_name = document.getElementById("family-name").value;
    var name = document.getElementById("name").value;
    var mail = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var street = document.getElementById("street").value;
    var city = document.getElementById("city").value;
    var postcode = document.getElementById("postal-code").value;
    
    if(username.length < 3 || username.length > 10){
        err.push("Невалидно потребителско име.");
    }
    if(family_name.length > 50 || name > 50){
        err.push("Невалидно име или фамилия.");
    }
    if(!/^[a-zA-Z0-9.!#$%&'+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:.[a-zA-Z0-9-]+)$/.test(mail)){
        err.push("Невалиден имейл.");
    }
    if(!/^[a-zA-Z0-9]+$/.test(password) || password.length < 6 || password.length > 10){
        err.push("Невалидна парола! Паролата може да съдържа главни, малки букви и цифри!");
    }
    if(!/^[0-9]{5}-[0-9]{4}|[0-9]{4}$/.test(postcode) && postcode.length != 0){
        err.push("Невалиден пощенски код!");
    }

    if(isUsernameUsed(username)){
        err.push("Съществува потребител със същото потребителско име.");
        console.log("има такъв юзър");
    }
    

    if(err.length != 0){
        const node = document.createTextNode(err);
        para.classList.add("error");
        para.appendChild(node);
    }
    else{
        const node = document.createTextNode("Успешна регистрация!");
        para.classList.add("success");
        para.appendChild(node);
    }
    
    document.getElementById("body").appendChild(para);
});

async function isUsernameUsed(username){
    var response = await fetch('https://jsonplaceholder.typicode.com/users');
    var database = await response.json();

    return database.find(user => user.username == username);
}