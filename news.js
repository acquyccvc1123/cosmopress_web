const param = new URLSearchParams(window.location.search)
const id= param.get("id")

fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/${id}?api_key=${API_KEY}`)
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        
        document.getElementById("content").innerHTML=data.basic_html
    })
    .catch(error=>console.error("Lỗi",error))

