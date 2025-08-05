

    
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const message = document.getElementById('message');

    const Adminname = 'Admin';
    const adminPassword = '123';

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

       
        message.textContent = '';
        message.className = '';

        if (password == adminPassword && username == Adminname) {
          
            message.textContent = `Добро пожаловать, администратор ${Adminname}!`;
            message.classList.add('message-success2');
        } else if (username && password) {
       
            message.textContent = `Пользователя "${username}" не существует!`;
            message.classList.add('message-success');
        } else {
          
            message.textContent = 'Пожалуйста, введите имя пользователя и пароль.';
            message.classList.add('message-error');
        }
    });
});