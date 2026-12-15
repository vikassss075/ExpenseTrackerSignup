axios.defaults.baseURL = 'http://localhost:3000';

const userEmail = document.getElementById('userEmail');
const userPassword = document.getElementById('userPassword');
const errorMsg = document.getElementById('errorMsg');

const formHandler = async (event) => {
    event.preventDefault();
    errorMsg.textContent = "";
    try {
        const email = userEmail.value;
        const password = userPassword.value;
        
        const response = await axios.post('/user/login', {
            email,
            password
        });

        localStorage.setItem('token', response.data.token);
        alert(response.data.message);
        window.location.href = '/expenses.html';
    } catch (error) {
        errorMsg.textContent = (error.response?.data?.message || 'Login failed');
    }
};
