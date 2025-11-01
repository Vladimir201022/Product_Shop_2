//localStorage.clear()
let counter = 0
if (localStorage.getItem("counter")){
    counter = +localStorage.getItem("counter")
}
else{
    localStorage.setItem("counter",0)
}
function createProduct(product){
    counter += 1
    localStorage.setItem("counter", counter)
    localStorage.setItem(`card${counter}`,JSON.stringify({
    'image': product.image,
    'rating':product.rating,      
    'value': product.value,
    'name': product.name,
    'cost':product.cost,
    'id':counter
  }));
}
let products__add = document.querySelector(".products__add")
let form_field = document.querySelector(".form_field")
let add_image = document.querySelector(".add_image")
let form_button = document.querySelector(".form__button")
products__add.addEventListener("click",()=>{
    add_image.classList.add("hide")
    form_field.classList.add("show")
})
form_button.addEventListener("click",function(event){
    event.preventDefault()
    let add_form = document.querySelector(".add_form")
    let image_path = document.querySelector("#image-path").value
    let rating = document.querySelector("#rating").value
    let value = document.querySelector("#value").value
    let name = document.querySelector("#name").value
    let cost = document.querySelector("#cost").value
    if (add_form.checkValidity()){
        createProduct({image: image_path, rating: rating, value: value, name: name, cost: cost})
    }
    location.reload()
})
function appendProducts(){
    let products = document.querySelector('.products')
    let keys = Object.keys(localStorage);
    keys = keys.sort()
    keys = keys.reverse()
    for(let key of keys){
        if(key != "counter"){
            let card = JSON.parse(localStorage.getItem(key))
            let newProduct = document.createElement('div')
            newProduct.className = 'products__card'
            newProduct.innerHTML =  `
            <img class="delete__image" src="images/delete.svg" alt="" data=${key.replace("card","")}>
            <div class="card__image-block">
            <img class="card__image" src="${card.image}" alt="">
            </div>
            <div class="card__description">
            <div class="card__meta">
                <div class="card__rating">${card.rating}</div>
                <div class="card__value">${card.value}</div>
            </div>
            <div class="card__name">${card.name}</div>
            <div class="card__cost">${card.cost}</div>
            </div>
            `
            products.append(newProduct)

        }
    }
    
    
}
appendProducts()

let delete_button = document.querySelectorAll(".delete__image")
let modal = document.querySelector(".modal")
for (let i=0;i<delete_button.length;i++){
    let button = delete_button[i]
    button.addEventListener("click",function(){
        modal.classList.add("active")
        modal.classList.remove("closed")
        let yes_button = document.querySelector("#yes")
        let no_button = document.querySelector("#no")
        no_button.addEventListener("click",function(){
            modal.classList.remove("active")
            modal.classList.add("closed")
        })
        yes_button.addEventListener("click",function(){
            modal.classList.remove("active")
            modal.classList.add("closed")
            let card = `card${button.getAttribute("data")}`
            console.log(card)
            localStorage.removeItem(card)
            setTimeout(()=>{
                location.reload()
            },600)
        })
    })
    
}