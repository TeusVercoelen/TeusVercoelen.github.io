document.addEventListener("DOMContentLoaded", function () {
    const birthDate = new Date("1999-03-30");
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayHasPassed =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
         today.getDate() >= birthDate.getDate());

    if (!birthdayHasPassed) {
        age--;
    }

    document.querySelectorAll(".my-age").forEach(element => {
        element.textContent = age;
    });
});