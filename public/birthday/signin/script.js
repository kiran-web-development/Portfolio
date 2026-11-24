document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.form');
  const nameInput = document.getElementById('yourname');
  const dateInput = document.getElementById('password');
  const submitBtn = document.querySelector('.btn');
  const errorMsg = document.getElementById('error-message');
  const successMsg = document.getElementById('success-message');

  function validateLogin(e) {
    if (e) e.preventDefault();

    // Reset previous messages
    if (errorMsg) {
      errorMsg.style.display = 'none';
      errorMsg.textContent = '';
    }
    if (successMsg) {
      successMsg.style.display = 'none';
      successMsg.textContent = '';
    }

    const enteredName = nameInput ? nameInput.value.trim() : '';
    const enteredDate = dateInput ? dateInput.value.trim() : '';

    // Validate Name: only 'monika', 'MONIKA', 'Monika', 'moni', 'MONI'
    const validNames = ['monika', 'moni'];
    if (!enteredName || !validNames.includes(enteredName.toLowerCase())) {
      showError('please enter corect name');
      if (nameInput) nameInput.focus();
      return;
    }

    // Validate Date of Birth: only '25/11/2006'
    // HTML5 input[type="date"] stores value as 'YYYY-MM-DD' ('2006-11-25')
    const validDates = ['2006-11-25', '25/11/2006', '25-11-2006'];
    if (!enteredDate || !validDates.includes(enteredDate)) {
      showError('please enter correct date of birth');
      if (dateInput) dateInput.focus();
      return;
    }

    // Both name and date are valid!
    sessionStorage.setItem('birthdayPersonName', enteredName);

    showSuccess(`Welcome, ${enteredName}! Redirecting to your birthday surprise... 🎉💖`);

    // Redirect to the birthday page
    setTimeout(() => {
      window.location.href = '../happy_birthday_moni.html';
    }, 1000);
  }

  function showError(msg) {
    if (errorMsg) {
      errorMsg.textContent = msg;
      errorMsg.style.display = 'block';
    } else {
      alert(msg);
    }
  }

  function showSuccess(msg) {
    if (successMsg) {
      successMsg.textContent = msg;
      successMsg.style.display = 'block';
    } else {
      alert(msg);
    }
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', validateLogin);
  }

  if (form) {
    form.addEventListener('submit', validateLogin);
  }
});
