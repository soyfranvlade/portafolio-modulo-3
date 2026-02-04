function obtenerClima() {

    const url = "https://api.open-meteo.com/v1/forecast?latitude=-33.45&longitude=-70.66&current_weather=true";

    fetch(url)
        .then(response => response.json())
       .then(data => {
    const temp = data.current_weather.temperature;
    const viento = data.current_weather.windspeed;
    const hora = data.current_weather.time;

    document.getElementById("tarjeta-clima").innerHTML = `
        <h2>Santiago de Chile</h2>
        <p>🕒 Hora medición: ${hora}</p>
        <p>🌡️ Temperatura: ${temp} °C</p>
        <p>💨 Viento: ${viento} km/h</p>
    `;
})

    
        
        .catch(error => {
            console.log(error);
        });
}
