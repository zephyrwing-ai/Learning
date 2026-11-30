try{
    const res = await fetch("https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=nature")
    const data = await res.json()
    console.log(data)
    document.body.style.backgroundImage = `url(${data.urls.full})`
    document.getElementById("author").textContent =`${data.user.name}`
}
catch (err) {
    document.body.style.backgroundImage = `url(https://images.unsplash.com/photo-1560008511-11c63416e52d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMTEwMjl8MHwxfHJhbmRvbXx8fHx8fHx8fDE2MjI4NDIxMTc&ixlib=rb-1.2.1&q=80&w=1080
)`
    document.getElementById("author").textContent = `By: Dodi Achmad`
}

try{
    const res = await fetch("https://api.coingecko.com/api/v3/coins/dogecoin")
    if(!res.ok){
        throw Error("Something went wrong")
    }
    const data = await res.json()
    document.getElementById("crypto-top").innerHTML = `
        <img src=${data.image.small}>
        <span>${data.name}<span>
        `
    document.getElementById("crypto").innerHTML += `
        <p>🎯: $${data.market_data.current_price.usd}</p>
        <p>👆: $${data.market_data.high_24h.usd}</p>
        <p>👇: $${data.market_data.low_24h.usd}</p>
        `
}

catch(err){
    console.error(err)
}



function getCurrentTime () {
    const data = new Date()
    document.getElementById("time").textContent = data.toLocaleTimeString("en-us", {timeStyle: "short"})
}

setInterval(getCurrentTime, 1000)

navigator.geolocation.getCurrentPosition(async position => {
    try{
        const url = `https://apis.scrimba.com/openweathermap/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&units=imperial`
        const res = await fetch(url)
        if(!res.ok) throw Error("Weather data not available")
        const data = await res.json()
        console.log(data)
        const iconUrl = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
        document.getElementById("weather").innerHTML = `
            <img src="${iconUrl}">
            <p id="weather-temp">${Math.round(data.main.temp)}°</p>
            <p id="weather-name">${data.name}</p>
            `
    }
    catch(err){
        console.log(err)
    }
})