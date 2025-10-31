// var myHttp = new XMLHttpRequest();

// myHttp.open("GET", "https://jsonplaceholder.typicode.com/posts");
// myHttp.send();
// myHttp.responseType = "json";
// myHttp.addEventListener("readystatechange", function () {
//   if (myHttp.readyState === 4 && myHttp.status >= 200 && myHttp.status < 300) {
//     console.log(myHttp.response);
//   }
// });

// function getPosts() {
//   var myHttp = new XMLHttpRequest();

// myHttp.open("GET" , "https://jsonplaceholder.typicode.com/posts");

// myHttp.send();

// myHttp.responseType = "json";

// myHttp.addEventListener("load" , function(){
//   if( myHttp.status >= 200 && myHttp.status < 300){
//     console.log(myHttp.response);
//   }
// })
// }
// getPosts()



/*

// project  comment

var mealsList = []

var searchInputElement = document.getElementById("searchInput")

getMeal("pizza");
function getMeal(meal) {
  var myHttp = new XMLHttpRequest();

  myHttp.open("GET", `https://forkify-api.herokuapp.com/api/search?q=${meal}`);

  myHttp.send();

  myHttp.responseType = "json";

  myHttp.addEventListener("load", function () {
    if (myHttp.status >= 200 && myHttp.status < 300) {
      
      var res = myHttp.response;

      mealsList = res.recipes

      //display
      displayData()
    }
  });
}


function displayData() {
   var cartona = '';
   for(var i = 0; i < mealsList.length ; i++){
    cartona += `
    <div class="col-md-3">
              <div class="card h-100">
                <img height="300px" class="card-img-top" src="${ mealsList[i].image_url}" alt="Title" />
                <div class="card-body">
                  <h4 class="card-title">${ mealsList[i].title.split(" " , 2).join(" ") }</h4>
                  <p class="card-text">${ mealsList[i].publisher}</p>
                </div>
              </div>
              
            </div>
    `
   }

   document.getElementById("rowData").innerHTML = cartona

}

searchInputElement.addEventListener("blur" , function(){
  getMeal(searchInputElement.value);
  searchInputElement.value = ""
})


*/


function getPizza() {
  var myHttp = new XMLHttpRequest();

  myHttp.open("GET", `https://forkify-api.herokuapp.com/api/search?q=pizza`);

  myHttp.send();

  myHttp.responseType = "json";

  myHttp.addEventListener("load", function () {
    if (myHttp.status >= 200 && myHttp.status < 300) {
      
      var res = myHttp.response;

      console.log(res.recipes , "getPizza");
      
    }
  });
}
function getPasta() {
  var myHttp = new XMLHttpRequest();

  myHttp.open("GET", `https://forkify-api.herokuapp.com/api/search?q=pasta`);

  myHttp.send();

  myHttp.responseType = "json";

  myHttp.addEventListener("load", function () {
    if (myHttp.status >= 200 && myHttp.status < 300) {
      
      var res = myHttp.response;

      console.log(res.recipes , "getPasta");
      
    }
  });
}

function getCorn() {
  var myHttp = new XMLHttpRequest();

  myHttp.open("GET", `https://forkify-api.herokuapp.com/api/search?q=corn`);

  myHttp.send();

  myHttp.responseType = "json";

  myHttp.addEventListener("load", function () {
    if (myHttp.status >= 200 && myHttp.status < 300) {
      
      var res = myHttp.response;

      console.log(res.recipes , "getCorn");
      
    }
  });
}



function one (){
  console.log("one");
  
}
function two (){
  console.log("two");
  
}
function three (){
  console.log("three");
  
}


getPizza()
getPasta()
getCorn()

one()
two()
three()

