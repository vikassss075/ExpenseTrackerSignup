axios.defaults.baseURL = 'http://localhost:3000';

const userName = document.getElementById('userName');
const userEmail = document.getElementById('userEmail');
const userPassword = document.getElementById('userPassword');
const errorMsg = document.getElementById('errorMsg');

const formHandler = async (event) => {
    event.preventDefault();
    errorMsg.textContent = '';

    try {
        const name = userName.value;
        const email = userEmail.value;
        const password = userPassword.value;

        await axios.post('/user/signup', {
            name,
            email,
            password
        });

        window.location.href = '/login.html';
    } catch (error) {
        errorMsg.textContent = error.response?.data?.message || 'Signup failed';
    }
};
