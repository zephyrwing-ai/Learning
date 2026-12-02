/**** front end code****/
document.getElementById('loadData').addEventListener('click', async () => {
    const response = await fetch("http://localhost:8000/api", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    })
    const data = await response.json()
    document.getElementById('result').textContent = JSON.stringify(data, null, 2)
})
/**** ends *****/
