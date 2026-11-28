




fetch ("https://apis.scrimba.com/jsonplaceholder/posts")
    .then(res => res.json())
    .then(data => {
        const postsArr = data.slice(0, 5)
        let postHtml = ""
        for(let post of postsArr) {
            postHtml += `
                        <h3>${post.title}</h3>
                        <p>${post.body}</p>
                        <hr />
                        `
        }
        document.getElementById("blog-list").innerHTML = postHtml
    })


document.getElementById("new-post").addEventListener("submit", function(e){
    e.preventDefault()
    const postTitle = document.getElementById("post-title").value
    const postBody = document.getElementById("post-body").value
    const data = JSON.stringify({
        title: postTitle,
        body: postBody
    })
    const options = {
        method: "POST",
        body: JSON.stringify(data),
        Headers: {
            "Content-Type": "application/json"
        }
    }
    fetch("https://apis.scrimba.com/jsonplaceholder/posts", options)
    .then(res => res.json())
    .then(post => {
        document.getElementById("blog-list").innerHTML = `
                        <h3>${post.title}</h3>
                        <p>${post.body}</p>
                        <hr />
                        ${document.getElementById("blog-list").innerHTML}
                        `
    })
})