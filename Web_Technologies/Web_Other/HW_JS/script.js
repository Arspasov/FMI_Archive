function validate() {
    var usernameVal = document.getElementById("username").value;
    var firstNameVal = document.getElementById("name").value;
    var familyNameVal = document.getElementById("family-name").value;
    var passwordVal = document.getElementById("password").value;
    var emailVal = document.getElementById("email").value;
    let postalCodeVal = document.getElementById("postal-code").value;
    let regexEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    let regexPassword = /^[a-zA-Z0-9]*$/;
    let regexPostalCode = /(^\d{6}-\d{4}$)|(^\d{4}$)/;

    createError();

    if ( validateUsername(usernameVal) && validateName(firstNameVal) && validateFamilyName(familyNameVal) &&
        validateEmail(emailVal, regexEmail) && validatePassword(passwordVal, regexPassword) && validatePostalCode(postalCodeVal, regexPostalCode)) {
            isUsernameTaken();
    }

    return false;
}






async function isUsernameTaken() {
    let usernameVal = document.getElementById("username").value;
    await fetch('https://jsonplaceholder.typicode.com/users' , {
        method : 'GET',
        mode: 'cors' 
    })
    .then(async response => {
        const database = await response.json();
        if(database .find(user=> user['username'] === usernameVal)) {
            setError("Невалидно потребителско име. Потребителят е вече регистриран", 'already-registered-user-id');
            return;
        }

        removeError('already-registered-user-id');
        successGeneration();
    }).catch(error => console.log(error));
}

function successGeneration() {
    if (document.querySelector('.success')) {
        return;
    }

    let postalCode = document.getElementById('postal-code');
    let success = document.createElement('p');
    success.id = 'success';
    success.innerHTML = "Успешнa регистрация";
    success.readOnly = true;
    postalCode.after(success);
}

function validateUsername(usernameVal) {
    if (usernameVal.length < 3   || usernameVal.length > 10) {
        setError('Невалидно потребителско име', 'username-error');
        return false;
    }

    removeError('username-error');
    return true;
}


function validateName (firstNameVal) {
    if (firstNameVal.length > 50) {
        setError('Невалидно име', 'name-error');
        return false;
    }

    removeError('name-error');
    return true;
}

function validateFamilyName(familyNameVal) {
    if (familyNameVal.length > 50) {
        setError('Невалидно фамилно име', 'family-name-error');
        return false;
    }

    removeError('family-name-error');
    return true;
}

function validateEmail(emailVal, regexEmail) {
    if (!emailVal.match(regexEmail)) {
        setError('Невалиден e-mail', 'email-error');
        return false;
    }
    
    removeError('email-error');
    return true;
}

function validatePassword(passwordVal, regexPassword) {
    if (passwordVal.length < 6  || passwordVal.length > 10 || !passwordVal.match(regexPassword)) {
        setError('Невалидна парола', 'password-error');
        return false;
    }

    removeError('password-error');
    return true;
}


function validatePostalCode(postalCodeVal, regexPostalCode) {
        if (!postalCodeVal.match(regexPostalCode) || postalCodeVal.length == 0) {
            setError('Невалиден пощенски код', 'postal-code-error');
            return false;
        }

        removeError('postal-code-error');
    return true;
}


function createError() {
    error = document.createElement('p');
    error.setAttribute('class', 'error');
    error.readOnly = true;
}


function setError(errorMessage, errorId) {

    if (document.querySelector('.error')) {
        return;
    }

    let postalCode = document.getElementById('postal-code');

    if (document.getElementById(errorId) == null) {
        error.innerHTML = errorMessage;
        error.setAttribute('id', errorId);
        error.style.width = error.length + 'ch';
        postalCode.after(error);
    }
    
}

function removeError(errorId) {
    let removeError = document.querySelector("#" + errorId);

    if (removeError != null) {
        removeError.remove();
    }
    
}