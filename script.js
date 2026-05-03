
function printCV() {
    window.print();
}

    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-GB', options);

    document.getElementById("currentDate").innerText = today;
