




fetch ("https://apis.scrimba.com/jsonplaceholder/posts")
    .then(res => res.json())
    .then(data => {
        console.log(data)
        const postsArr = data.slice(0, 5)
        console.log(postsArr)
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
