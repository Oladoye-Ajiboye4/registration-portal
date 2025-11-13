let allUsers = [];
formError.style.display = 'none'
let userID = 0;
let validateDataVariable = false

let db = JSON.parse(localStorage.getItem('users'))
if (db && db.length > 0) {
    allUsers = db;
    loadTable();
} 

const addData = () => {

    if (firstName.value.trim() === "" || lastName.value.trim() === "" || dobInput.value === "" || email.value.trim() === "" || phone.value.trim() === "") {
        formError.style.display = 'block'
        formError.textContent = 'Please Fill all fields!'
        setTimeout(() => {
            formError.style.display = 'none'
        }, 3000);
    } else {
        const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        if (emailRegex.test(email.value) && phone.value.length === 11) {
            generateId();
            validateData()

            if (validateDataVariable) {
                const userObj = {
                    id: userID,
                    firstName: firstName.value,
                    lastName: lastName.value,
                    dob: dobInput.value,
                    email: email.value,
                    phone: phone.value,

                };

                allUsers.push(userObj);
                localStorage.setItem('users', JSON.stringify(allUsers));
                firstName.value = ''
                lastName.value = ''
                dobInput.value = ''
                email.value = ''
                phone.value = ''
                
                loadTable();
            }
        } else {
            formError.style.display = 'block'
            formError.textContent = 'Email or Phone number is invalid!'
            setTimeout(() => {
                formError.style.display = 'none'
            }, 3000);
        }
    }
}

function generateId() {
    const randomNum = Math.round(Math.random() * 10000);
    userID = Number('202500' + randomNum)
    if (allUsers.find(user => user.id === userID)) {
        generateId();
    }
}

function validateData() {

    const duplicateUser = allUsers.find(user => user.firstName === firstName.value && user.lastName === lastName.value && user.dob === dobInput.value && user.email === email.value && user.phone === phone.value)
    if (duplicateUser) {
        validateDataVariable = false;
        formError.style.display = 'block'
        formError.textContent = 'Duplicate Entry! This user already exists.'
        setTimeout(() => {
            formError.style.display = 'none'
        }, 3000);
    } else if(allUsers.find(user => (user.email === email.value && (user.firstName === firstName.value || user.lastName === lastName.value) || (user.phone === phone.value && (user.firstName === firstName.value || user.lastName === lastName.value))))) {
        validateDataVariable = false;
        formError.style.display = 'block'
        formError.textContent = 'Name with same Email or Phone number already exists!'
        setTimeout(() => {
            formError.style.display = 'none'
        }, 3000);
    } else {
        validateDataVariable = true;
    }
}
function loadTable() {
    if (allUsers.length > 0) {
        tbody.innerHTML = ''

        for (let i = 0; i < allUsers.length; i++) {
            emptyDataInfo.style.display = 'none'
            tbody.innerHTML += `<tr>
                                    <td>${i + 1}</td>
                                    <td>${allUsers[i].id}</td>
                                    <td>${allUsers[i].firstName}</td>
                                    <td>${allUsers[i].lastName}</td>
                                    <td>${allUsers[i].dob}</td>
                                    <td>${allUsers[i].email}</td>
                                    <td>${allUsers[i].phone}</td>
                                </tr>`
        }
    }
}