//const promise = fetch(`http://api.weatherapi.com/v1/current.json?key=9fdfe7eec0384c42b43135117260901&q=London&aqi=yes`)


//  console.log(obj);  //it show Promise { <pending> } because it is aync task.it take some time to take the data from erver

// promise.then((response)=>{
//    console.log(response);   

// }).catch((error)=>{
//                         //it handle errors.it is called reject state
// })

// promise.then((response) => {
//     const pro2 = response.json();
//     pro2.then((data) => {
//         console.log(data);

//     })
// })

// promise
// .then(response=>response.json())
// .then(data=>console.log(data))   //clean format
// .catch(error=>console.log(error))



document.querySelector('button').addEventListener('click', () => {
    const location = document.getElementById("location").value

    

    const promise = fetch(`http://api.weatherapi.com/v1/current.json?key=9fdfe7eec0384c42b43135117260901&q=${location}&aqi=yes`)

    promise
    .then(response => response.json())
      .then(data => {
    //   temperature
      document.getElementById('temp').innerHTML = `${data.current.temp_c} °C`;

      // city
      document.getElementById('city').innerHTML = data.location.name;
       document.getElementById('condition').innerHTML=  data.current.condition.text;
       document.getElementById('hum').innerHTML=`${data.current.humidity}%`
       document.getElementById('wind').innerHTML=`${data.current.wind_kph}Km/h`
        document.querySelector('img').src = "https:" + data.current.condition.icon;

       



    })
})