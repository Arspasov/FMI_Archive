function validateForm() {
    let usernameValue = document.forms["form-for-register"]["username"].value;
    let firstNameValue = document.forms["form-for-register"]["name"].value;
    let familyNameValue = document.forms["form-for-register"]["family-name"].value;
    let passwordValue = document.forms["form-for-register"]["password"].value;
    let emailValue = document.forms["form-for-register"]["email"].value;
    let postalCodeValue = document.forms["form-for-register"]["postal-code"].value;
    let requiredFields = document.querySelectorAll('.required');
    let emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    let passwordRegex = /^[a-zA-Z0-9]*$/;
    let postalCodeRegex = /^\d{6}-\d{4}|\d{4}$/;

    createError();

    if (checkRequiredFields(requiredFields) && validateUsername(usernameValue) && validateName(firstNameValue) && validateFamilyName(familyNameValue) &&
        validateEmail(emailValue, emailRegex) && validatePassword(passwordValue, passwordRegex) && validatePostalCode(postalCodeValue, postalCodeRegex)) {
        sendXMLHTTPRequest();
    }

    return false;
}

//#region XMLHTTPRequest
async function sendXMLHTTPRequest() {
    let xhr = new XMLHttpRequest();
    xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);
    xhr.onload = function (e) {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                let response = JSON.parse(xhr.responseText);
                checkIfUsernameIsTaken(response);
            } else {
                console.error(xhr.statusText);
            }
        }
    };

    xhr.onerror = function (e) {
        console.error(xhr.statusText);
    };

    xhr.send(null);
}

function checkIfUsernameIsTaken(response) {
    let usernameValue = document.forms["form-for-register"]["username"].value;
    if (response.find(user => user['username'] === usernameValue)) {
        setError("Невалидно потребителско име", 'already-registered-user-id');
        return;
    }

    removeError('already-registered-user-id');
    createSuccessElement();
}

//#endregion

//#region formValidation

function checkRequiredFields(requiredFields) {
    if (Array.from(requiredFields).find(element => element.value === "")) {
        setError('Попълни задължителните полета', 'empty-error');
        return false;
    }
    
    removeError('empty-error');
    return true;
}

function validateUsername(usernameValue) {
    if ((usernameValue.length - 3) * (usernameValue.length - 10) > 0) {
        setError('Невалидно потребителско име', 'username-error');
        return false;
    }

    removeError('username-error');
    return true;
}

function validateName (firstNameValue) {
    if (firstNameValue.length > 50) {
        setError('Невалидно име', 'name-error');
        return false;
    }

    removeError('name-error');
    return true;
}

function validateFamilyName(familyNameValue) {
    if (familyNameValue.length > 50) {
        setError('Невалидно фамилно име', 'family-name-error');
        return false;
    }

    removeError('family-name-error');
    return true;
}

function validateEmail(emailValue, emailRegex) {
    if (!emailValue.match(emailRegex)) {
        setError('Невалиден e-mail адрес', 'email-error');
        return false;
    }
    
    removeError('email-error');
    return true;
}

function validatePassword(passwordValue, passwordRegex) {
    if ((passwordValue.length - 6) * (passwordValue.length - 10) > 0 || !passwordValue.match(passwordRegex)) {
        setError('Невалидна парола', 'password-error');
        return false;
    }

    removeError('password-error');
    return true;
}

function validatePostalCode(postalCodeValue, postalCodeRegex) {
    if (postalCodeValue != '') {
        if (!postalCodeValue.match(postalCodeRegex)) {
            setError('Невалиден пощенски код', 'postal-code-error');
            return false;
        }

        removeError('postal-code-error');
    }

    return true;
}

//#endregion

//#region error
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

//#endregion

function createSuccessElement() {
    if (document.querySelector('.success')) {
        return;
    }

    let postalCode = document.getElementById('postal-code');
    let success = document.createElement('p');
    success.setAttribute('class', 'success');
    success.setAttribute('id', 'success');
    success.innerHTML = "Успешно влизане";
    success.readOnly = true;
    postalCode.after(success);
}