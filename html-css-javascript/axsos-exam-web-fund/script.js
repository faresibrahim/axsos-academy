const button = document.getElementById('show-more-btn');

button.addEventListener('click', function () {

  button.style.display = "none";
});


function changeText() {
  text=document.getElementById("show-more-btn");
  console.log("Function is executed");
  text.style.display == 'none' ? text.style.display = 'block' : text.style.display = 'none';
  
}


function changeImage() {
  const img = document.getElementById("imgClickAndChange");
  if (img.getAttribute("src") === "") {
    img.setAttribute("src", "C:\\Users\\Fares\\OneDrive\\Desktop\\Axsos\\WebFund\\WebFund\\bluecar.png");
  }
}

function decreaseAppointment() {
  const appointmentNum = document.getElementById("appointment-num");
  let number = Number(appointmentNum.textContent);
  if (number > 0) {
    number--;
    appointmentNum.textContent = number;
  }
}

function changeTextAndImage() {
  const img = document.getElementById("client-img");
  img.setAttribute("src", "C:\\Users\\Fares\\OneDrive\\Desktop\\Axsos\\WebFund\\WebFund\\client.png");
}