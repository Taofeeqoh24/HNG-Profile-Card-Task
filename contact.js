const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const FullName = document.getElementById("fullName");
  const Email = document.getElementById("email");
  const Message = document.getElementById("message");
  const Subject = document.getElementById("subject");
  const NameError = document.getElementById("nameError");
  const EmailError = document.getElementById('emailError');
  const SubjectError = document.getElementById('subjectError');
  const MessageError = document.getElementById('messageError');
  const success = document.getElementById("success");

  NameError.textContent = "";
  EmailError.textContent = "";
  SubjectError.textContent = "";
  MessageError.textContent = "";

  let isValid = true;

  //validate name
  if (FullName.value.trim() === "") {
    NameError.textContent = "This is a required field";
    isValid = false;
  }
  //validate email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (Email.value.trim() === "") {
      EmailError.textContent = "This is a required field";
      isValid = false;
    } else if (!Email.value.match(emailPattern)) {
      EmailError.textContent = "Enter a valid email address";
      isValid = false;
    }
   //validate subject
   if (Subject.value.trim() === "") {
    SubjectError.textContent = "This is a required field"
    isValid = false;
   }

   //validate message
   if (Message.value.trim() === "") {
    MessageError.textContent = "This is a required field"
    isValid = false;
   } else if (Message.value.length < 10) {
    MessageError.textContent = "Message must be at least 10 characters"
    isValid = false;
   }

  if (isValid) {
    success.style.color = "green";
    // success.textContent = "Form submitted successfully!";
    alert ("Form Submitted Successfully");
    form.reset();
  }
});