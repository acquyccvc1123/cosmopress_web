fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${API_KEY}`)
    .then((response) => response.json())
    .then((data) => {
        for (let index = 0; index < 3; index++) {
            document.getElementById("sliderImg").innerHTML += `
            <div class="carousel-item" data-bs-interval="${2000 * (index + 1)}">
                <img src="${data[index].hdurl}" class="d-block w-100 imgDetail" alt="...">
            </div>`
        }
        document.getElementsByClassName("carousel-item")[0].classList.add("active")
    })
    .catch(error => console.error("Lỗi", error))

fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${API_KEY}`)
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        for (let index = 0; index < data.length; index++) {
            let url =data[index].basic_html_url
            let postId=url.split("/")[7];
            document.getElementById("newList").innerHTML += `
            <div class="col-12 md:col-6 lg:col-4 my-3">
                <section class="card" style="max-width: 320px">
                    <img src="${data[index].hdurl}" class="card-img-top imgNew" alt="...">
                    <div class="card-body">
                        <h4 class="card-title" style="height:80px">${data[index].title}</h4>
                        <p class="card-text newContent">${data[index].alt}</p>
                        <a href="news.html?id=${postId}" class="btn-solid theme-primary">Read now</a>
                    </div>
                </section>
            </div>`
        }
        document.getElementsByClassName("carousel-item")[0].classList.add("active")
    })
    .catch(error => console.error("Lỗi", error))
