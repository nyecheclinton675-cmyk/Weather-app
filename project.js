let cityName = prompt("Enter the City Name");

let urlWeather = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&APPID=1f2590bf44b2751971595d4b0d401c0e`;

let urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&APPID=1f2590bf44b2751971595d4b0d401c0e`;

let temp = document.getElementById("temp");
let homeIcon = document.getElementById("homeIcon");
let condition = document.getElementById("condition");
let forecast = document.getElementById("forecast");


fetch(urlWeather)
.then((response) => response.json())
.catch(err => {
    console.log(err);
    // alert("Error Occurred: Possibly Invalid Cityname");
    // location.reload();
    
    
})
.then((data) => {
    let weatherCondition = data.weather[0].main
    console.log({data});
    temp.textContent = data.main.temp + " " + "K";
    temp.style.color = "green";
    condition.textContent = weatherCondition;

    if(weatherCondition == "Rain") {
        homeIcon.textContent = "🌨️"
    } else if (weatherCondition == "Sunny") {
        homeIcon.textContent = "☀️"
    } else if (weatherCondition == "Clouds") {
        homeIcon.textContent = "☁️"
    } else if (weatherCondition == "Clear") {
        homeIcon.textContent = "🌤️"
    }
   
    
})
.catch(err => {
    console.log(err);
    console.log("An Error Occurred...");
    alert("Error Occurred: Possibly Invalid Cityname");
    location.reload();
    
    
})



//Fetching API FORECAST
fetch(urlForecast)
.then(response => response.json())
.catch((err)=> {
    console.log(err);
    // alert("Error Occurred: Possibly Invalid Cityname");
    // location.reload();
    
})
.then(data => {
    console.log({data});
   
    data.list.forEach((value) => {
        console.log(value);
       
        let card = document.createElement("div");
        card.className = "forecast-card";

        card.innerHTML = `
            <div class="time">${extractTime(value.dt_txt)}</div>
            <div  class="icon">${conditionCheck(value.weather[0].main )}</div>
            <div class="temp">${value.main.temp}</div>
        `

        forecast.appendChild(card);


        
        
    });
    

})
.catch(err => {
    console.log(err);  
    // alert("Error Occurred: Possibly Invalid Cityname");
    // location.reload();
}
)

//<div  class="icon">${value.weather[0].main == "Rain" ? "🌨️" : "☀️"}</div>
function conditionCheck (value) {
    let homeData; 
    if(value == "Rain") {
        homeData = "🌨️"
    } else if (value == "Sunny") {
        homeData = "☀️"
    } else if (value == "Clouds") {
        homeData = "☁️"
    } else if (value == "Clear") {
        homeData = "🌤️"
    } else {
        homeData = " ";
    }


    return homeData;
   
}


function extractTime(datetimeStr) {
  const date = new Date(datetimeStr);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}



// async function fetchApiForecast() {
//     try {
//         let response = await fetch(urlForecast);
//         let data = await response.json();

//         console.log("Try and Catch", data );
        
//     } catch (error) {
        
//     }
// }

// fetchApiForecast();