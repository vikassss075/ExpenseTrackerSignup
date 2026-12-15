axios.defaults.baseURL = 'http://localhost:3000';
const token = localStorage.getItem('token');
if (!token) {
    window.location.href = '/login.html';
}
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

const moneySpent = document.getElementById('spent');
const amountDesc = document.getElementById('description');
const amountCat = document.getElementById('category');
const info = document.getElementById('infoMsg');
const expenseList = document.getElementById('expenseList');

window.addEventListener('DOMContentLoaded', async (event)=>{
    event.preventDefault();
    try{
        const response = await axios.get('/expenses')

        response.data.expenses.forEach((expense) => {
            showExpenses(expense);
        });
    }catch(error){
        console.log(error.message);
    }
})

function showExpenses(expense){
      const li = document.createElement('li');
        li.id = expense.id;
        li.innerHTML = `Amount: ${expense.spent} - Description: ${expense.description} - Category: ${expense.category}<button type="button" id="deleteBtn" onclick="deleteExpense(${expense.id})">Delete</button>`;
        expenseList.appendChild(li);
}
const formHandler = async (event)=>{
    event.preventDefault();
    try{
        info.textContent = "";
        const spent = moneySpent.value;
        const description = amountDesc.value;
        const category = amountCat.value;
        
        const response = await axios.post('/expenses', {
            spent,
            description,
            category
        });
        showExpenses(response.data.expense);
        info.textContent = response.data.message;
        setTimeout(() => {
        info.textContent = '';
        }, 3000);
        event.target.reset();

    }catch(error){
        console.log(error.response?.data?.message || 'unable to add expense');
    }
};

const deleteExpense = async (id)=>{
    try{
        await axios.delete(`/expenses/${id}`);
        document.getElementById(id).remove();
    }catch(error){
        console.log(error.message);
    }
}