function validateForm() {
    let usernameValue = document.forms["form-for-register"]["username"].value;
    let passwordValue = document.forms["form-for-register"]["password"].value;
    let phoneValue = document.forms["form-for-register"]["phone"].value;
    let emailValue = document.forms["form-for-register"]["email"].value;
    let apartmentNumberValue = document.forms["form-for-register"]["apartment-number"].value;
    let phoneRegex = /^\d{10}$/;
    let emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

    let username = document.getElementById("username");
    let password = document.getElementById("password");
    let phone = document.getElementById("phone");
    let email = document.getElementById("email");
    let apartmentNumber = document.getElementById("apartment-number");
    let error = document.createElement('input');

    error.setAttribute('class', 'input-error');
    error.setAttribute('type', 'text');
    error.readOnly = true;

    if (phoneValue == "" || usernameValue == "" || passwordValue == "" || emailValue == "" || apartmentNumberValue == "") {
        if (document.getElementById("empty-error") == null) {
            error.setAttribute('value', 'Попълни всички полета!');
            error.setAttribute('id', 'empty-error');
            username.before(error);
        }

        return false;
    }
    else {
        let removeError = document.getElementById("empty-error");

        if (removeError != null) {
            removeError.remove();
        }
    }

    if (!phoneValue.match(phoneRegex)) {
        if (document.getElementById("phone-error") == null) {
            error.setAttribute('value', 'Невалиден телефонен номер!');
            error.setAttribute('id', 'phone-error');
            phone.after(error);
        }
        
        return false;
    }
    else {
        let removeError = document.getElementById("phone-error");

        if (removeError != null) {
            removeError.remove();
        }
    }

    if (!emailValue.match(emailRegex)) {
        if (document.getElementById("email-error") == null) {
            error.setAttribute('value', 'Невалиден имейл адрес!');
            error.setAttribute('id', 'email-error');
            email.after(error);
        }

        return false;
    }
    else {
        let removeError = document.getElementById("email-error");

        if (removeError != null) {
            removeError.remove();
        }
    }

    if (isNaN(apartmentNumberValue)) {
        if (document.getElementById("phone-error") == null) {
            error.setAttribute('value', 'Невалиден номер на апартамент!');
            error.setAttribute('id', 'apartment-number-error');
            apartmentNumber.after(error);
        }
        
        return false;
    }
    else {
        let removeError = document.getElementById("apartment-number-error");

        if (removeError != null) {
            removeError.remove();
        }
    }

    return true;
}