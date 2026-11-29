fetch("https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=nature")
.then(res => res.json())
.then(data => {
	console.log(data)
	document.body.style.backgroundImage = `url(${data.urls.full})`
    document.getElementById("author").textContent =`${data.user.name}`
})

fetch("https://api.coingecko.com/api/v3/coins/dogecoin")
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err))