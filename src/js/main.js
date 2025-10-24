console.log(typeof Mustache);

let source = [
    {
        img: "./src/img/576000500.jpg",
        star: '<img src="./src/img/Full_Star_Yellow.svg.png" alt="star">'.repeat(5),
        productName: "Ноутбук",
        price: "67 000 ₴"
    },
    {
        img: "./src/img/576060782.jpg",
        star: '<img src="./src/img/Full_Star_Yellow.svg.png" alt="star">'.repeat(3),
        productName: "Ноутбук 2",
        price: "23 000 ₴"
    },
    {
        img: "./src/img/582457354.jpg",
        star: '<img src="./src/img/Full_Star_Yellow.svg.png" alt="star">'.repeat(4),
        productName: "Ноутбук 3 ",
        price: "45 000 ₴"
    },
    {
        img: "./src/img/593792026.jpg",
        star: '<img src="./src/img/Full_Star_Yellow.svg.png" alt="star">'.repeat(5),
        productName: "Ноутбук 4",
        price: "32 000 ₴"
    },
    {
        img: "./src/img/596102605.jpg",
        star: '<img src="./src/img/Full_Star_Yellow.svg.png" alt="star">'.repeat(4),
        productName: "Ноутбук 5",
        price: "89 000 ₴"
    },
]

let template = document.querySelector("template").innerHTML;

source.forEach(source => {
    let renderHtml = Mustache.render(template, source);
    document.getElementById("containerCards").insertAdjacentHTML("beforeend", renderHtml)
})
