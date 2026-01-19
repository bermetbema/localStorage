
//   function saveData() {
//     localStorage.setItem("name", "Bermet");
//     alert("Маалымат сакталды!");
//   }

  
//   function showData() {
//     let data = localStorage.getItem("name");
//     alert(data);
//   }

// let user = {
//     name: 'Bermet',
//     age: 17,
    
// }

// localStorage.setItem('user', JSON.stringify(user));

// let data = JSON.parse(localStorage.getItem('user'));
// console.log(data.name); 

// localStorage.setItem('word', 'Heloo')

// alert(localStorage.getItem('word'))



  function saveData() {
    localStorage.setItem("info", "Салам, бул localStorage'дегы маалымат");
    alert("Маалымат сакталды!");
  }


  function showData() {
    let data = localStorage.getItem("info");

    let p = document.createElement("p"); // жаңы тег
    p.textContent = data;

    document.getElementById("result").appendChild(p);
  }