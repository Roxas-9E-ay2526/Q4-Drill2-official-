function LookHeatIndex() {
    
    let tempInput = document.getElementById("temperature").value;
    let humidInput = document.getElementById("humidity").value;

    if (tempInput === "" || humidInput === "") {
        document.getElementById("display1").innerHTML = "Please fill in all fields.";
        return;
    }

    let temperature = parseFloat(tempInput);
    let humidity = parseFloat(humidInput);

    
    if (temperature < 0 || humidity < 0 || humidity > 100) {
        document.getElementById("display1").innerHTML = "Please enter valid values.";
        return;
    }

    document.getElementById("display1").innerHTML = "";
    let heatIndex = temperature + (0.33 * humidity) - 4;
    heatIndex = Math.round(heatIndex * 10) / 10;
    let status = "";

    switch (true) {
        case (heatIndex <= 27):
            status = "Comfortable / Cool";
            break;
        case (heatIndex <= 32):
            status = "Warm";
            break;
        case (heatIndex <= 37):
            status = "Hot";
            break;
        case (heatIndex <= 41):
            status = "Very Hot / Caution";
            break;
        default:
            status = "Extreme Heat / Danger";
    }

    window.alert("Heat Index: " + heatIndex + "°C\nStatus: " + status);
}