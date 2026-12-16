

    fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=cqrcBJGgrCRRQtCffFG69FMjTtdd7KwGzw9D9Kfc`)
        .then((response) => response.json())
        .then((data) => {
            console.log(data)

            document.getElementById("name").innerHTML = data.title
            document.getElementById("describe").innerHTML = data.alt
            document.getElementById("report_date").innerHTML = data.date
            document.getElementById("Img").innerHTML = data.media_type

        })

        .catch(error => console.error("Lỗi", error))