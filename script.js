const header = document.querySelector("header");

window.addEventListener("scroll", function() {
    header.classList.toggle("sticky",this.window.scrollY > 120);
})
let menu = document.querySelector("#menu-icon");
let navlist = document.querySelector('.navlist');

menu.onclick = () =>{
    menu.classList.toggle('bx-x');
    navlist.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navlist.classList.remove('active');
}



// ------------------ Contact Form Script ------------------
// const form = document.querySelector(".contact-form form");

// if (form) {
//   form.addEventListener("submit", function(e) {
//     e.preventDefault(); 

//     fetch(form.action, {
//       method: form.method,
//       body: new FormData(form),
//       headers: {
//         'Accept': 'application/json'
//       }
//     }).then(response => {
//       if (response.ok) {
        
//         alert("✅ Message sent successfully!");
//         form.reset();
//       } else {
//         alert("❌ Something went wrong! Please try again.");
//       }
//     }).catch(error => {
//       alert("⚠️ Network error. Please check your connection.");
//     });
//   });
// }





// ------------------ Contact Form Script ------------------
const form = document.querySelector(".contact-form form");

if (form) {
  // Create message box
  const messageBox = document.createElement("div");
  messageBox.style.marginTop = "15px";
  messageBox.style.padding = "12px";
  messageBox.style.borderRadius = "8px";
  messageBox.style.fontSize = "14px";
  messageBox.style.fontWeight = "500";
  messageBox.style.display = "none"; 
  form.appendChild(messageBox);

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    fetch(form.action, {
      method: form.method,
      body: new FormData(form),
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok) {
        // success style
        messageBox.textContent = "✅ Message sent successfully!";
        messageBox.style.display = "block";
        messageBox.style.backgroundColor = "#d4edda";
        messageBox.style.color = "#155724";
        messageBox.style.border = "1px solid #c3e6cb";
        form.reset();

      } else {
        // error style
        messageBox.textContent = "❌ Something went wrong! Please try again.";
        messageBox.style.display = "block";
        messageBox.style.backgroundColor = "#f8d7da";
        messageBox.style.color = "#721c24";
        messageBox.style.border = "1px solid #f5c6cb";
      }

      // hide after 4s
      setTimeout(() => {
        messageBox.style.display = "none";
      }, 4000);

    }).catch(error => {
      // network error
      messageBox.textContent = "⚠️ Network error. Please check your connection.";
      messageBox.style.display = "block";
      messageBox.style.backgroundColor = "#fff3cd";
      messageBox.style.color = "#856404";
      messageBox.style.border = "1px solid #ffeeba";

      setTimeout(() => {
        messageBox.style.display = "none";
      }, 4000);
    });
  });
}
