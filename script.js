let myimg1 = document.getElementById("img1")
let myimg2 = document.getElementById("img2")
let myimg3 = document.getElementById("img3")
let myimg4 = document.getElementById("img4")
let myimg5 = document.getElementById("img5")


let mbl1 = document.getElementById("mbl1")
let mbl2 = document.getElementById("mbl2")
let mbl3 = document.getElementById("mbl3")
let mbl4 = document.getElementById("mbl4")
let mbl5 = document.getElementById("mbl5")

let mbl_img = [mbl1,mbl2,mbl3,mbl4,mbl5];



let mybutton = document.getElementById("btn")

let color1 =   "linear-gradient(to bottom, #510c10 20%, white 100%)";
let color5 =   "linear-gradient(to bottom, #4E9F94 20%, white 100%)";
let color3 =   "linear-gradient(to bottom, #0B1F36 20%, white 100%)";
let color2 =   "linear-gradient(to bottom, #5B559E 20%, white 100%)";
let color4 =   "linear-gradient(to bottom, #08413D 20%, white 100%)";
// let color6 =   "linear-gradient(to bottom, #510c10 20%, white 100%)";

let mycolors =  [color1, color2, color3, color4, color5];

// let myimgarray  = [ myimg1 , myimg5, myimg3 , myimg2 , myimg4]


let myimgarray = document.querySelectorAll(".java picture ");
myimgarray.forEach((pic, index) => {
    pic.style.display = index === 0 ? "block" : "none";
});



let navcolor = document.getElementById("nav");

let currentIndex = 0

function slider() {

currentIndex++
if (currentIndex >= myimgarray.length || currentIndex >= mbl_img.length ) {
  
  currentIndex = 0;
}
for (let i = 0; i < myimgarray.length; i++) {
  if (i === currentIndex) {
    myimgarray[i].style.display = "block"
  
    navcolor.style.background = mycolors[currentIndex];
   
  }
  
  else {
    myimgarray[i].style.display = "none"
    
    
  }
  myimgarray[i].style.display =
    i === currentIndex ? "block" : "none";
  if (currentIndex== 0 ) {
    navcolor.style.background ="linear-gradient(to bottom, #510c10 20%, white 100%)";
  }

}
};


let myslider;

function startSlider() {
    myslider = setInterval(slider, 2000);
}

function stopSlider() {
    clearInterval(myslider);
}

startSlider();

mybutton.addEventListener("mouseenter", stopSlider);
mybutton.addEventListener("mouseleave", startSlider);


  // hover products effect
  

let product1 = document.getElementById("product1")
let product2 = document.getElementById("product2")
let product3 = document.getElementById("product3")
let product4 = document.getElementById("product4")
let product5 = document.getElementById("product5")
let product6 = document.getElementById("product6")
let product7 = document.getElementById("product7")
let product8 = document.getElementById("product8")

let products = [
    { img: product1, hover: "product1-hover.webp", original: "product1.webp" },
    { img: product2, hover: "product2-hover.webp", original: "product2.webp" },
    { img: product3, hover: "product3-hover.avif", original: "product3.avif" },
    { img: product4, hover: "product4-hover.webp", original: "product4.webp" },
    { img: product5, hover: "product5-hover.webp", original: "product5.avif" },
    { img: product6, hover: "product6-hover.webp", original: "product6.webp" },
    { img: product7, hover: "product7-hover.webp", original: "product7.webp" },
    { img: product8, hover: "product8-hover.webp", original: "product8.webp" }
];

 

 products.forEach( function(product){

      

product.img.addEventListener("mouseover" , function () {
  product.img.src = product.hover;
  

});

product.img.addEventListener("mouseout", function() {
  product.img.src = product.original;
  
   
  
 });
 });
// moving glow  btn

 let btn = document.querySelectorAll(".myBtn");

 
let glow = document.querySelectorAll(".glow");

btn.forEach((button ,index) => {
   button.addEventListener("mousemove", (e) => {
    let rect = button.getBoundingClientRect();


    glow[index].style.left = (e.clientX - rect.left - 32) + "px";
    glow[index].style.top = (e.clientY - rect.top - 32) + "px";
});

}); 


btn.forEach((button ,index) => {
button.addEventListener("mouseleave", () => {
    glow[index].style.left = "-100px";
    glow[index].style.top = "-100px";
})
})
