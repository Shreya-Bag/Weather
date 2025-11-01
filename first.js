document.querySelector('button').addEventListener('click',()=>{
    const input = document.getElementById('location').value ;
    const obj = fetch(`http://api.weatherapi.com/v1/current.json?key=cb520e455e9042728e8173800252810&q=${input}&aqi=yes`)
    obj.then(response =>response.json()).then(data=>updateOutput(data));
})

const input = document.getElementById('location') ;
input.addEventListener('click',()=>{
    const output = document.getElementById('weatherInfo');
    output.innerHTML="";
})

function updateOutput(data){
        const output = document.getElementById('weatherInfo');
        const image = document.createElement('img')
        image.src=`${data.current.condition.icon}`
        image.style.height="20px";
        image.style.width="30px";
        output.innerHTML=`Temperature : ${data.current.temp_c} \u2103<br>Weather : ${data.current.condition.text} `;
        output.appendChild(image);

}