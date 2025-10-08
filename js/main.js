document.addEventListener("DOMContentLoaded", function () {
    fetch("../src/number-phone.html")
      .then(response => response.text())
      .then(data => {
        // Lấy tất cả các phần tử có class 'header-placeholder'
        let placeholders = document.querySelectorAll(".header-placeholder");
        console.log(placeholders)
        // Lặp qua từng phần tử và chèn nội dung
        placeholders.forEach(placeholder => {
          placeholder.innerHTML = data;
        });
      })
});
let numberPhone = () =>{
    let numberPhone_value = '0342452727';
    let phone_href = document.querySelectorAll('.numberPhone-href');
    phone_href.forEach((element) =>{
        element.href = 'tel:' + numberPhone_value;
    })
    let phone_value = document.querySelectorAll('.numberPhone-value');
    phone_value.forEach((element) =>{
        element.textContent = numberPhone_value
    })
}
numberPhone();
let showMenu = () =>{
    const nav = document.querySelector('nav');
    const toggle = document.querySelector('.toggle_menu');
    const menuItems = document.querySelectorAll('.menu-mobile ul li a');
    const overlay = document.getElementById('body_overlay');
    const closeWindow = document.querySelector('.close-wrapper');

    toggle.onclick = function () {
        nav.classList.toggle('hide');
        overlay.style.display = 'block';
    }

    // Đóng menu khi nhấp bên ngoài menu hoặc toggle
    document.onclick = function (event) {
        if (!nav.contains(event.target) && !toggle.contains(event.target)) {
            nav.classList.add('hide');
            overlay.style.display = 'none';
        }
    }

    // Đóng menu khi nhấp vào một mục menu
    menuItems.forEach(item => {
        item.onclick = function () {
            nav.classList.add('hide');
            overlay.style.display = 'none';
        }
    });
    closeWindow.onclick = function(){
        nav.classList.add('hide');
        overlay.style.display = 'none';
    }
}
document.getElementById('menu-son').onclick = function(){
    showMenu();
};
const carousel = document.querySelector(".carousel-feedback");
const arrowBtn = document.querySelectorAll('.wrapper-feedback i');
let isDragging = false, startX , startScrollLeft;
const autoScroll = () => {
    if (!isDragging) { // Chỉ tự động cuộn khi không kéo
        const firtsCardWWidth = document.querySelector('.card-items-feedback').offsetWidth; // lấy width của div card-items-feedback
        carousel.scrollLeft += firtsCardWWidth; 
        if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth) {
            carousel.scrollLeft = 0; 
        }
    }
}


let autoScrollInterval = setInterval(autoScroll, 3000); 

arrowBtn.forEach(btn =>{
    btn.addEventListener('click',()=>{
        const firtsCardWWidth = document.querySelector('.card-items-feedback').offsetWidth; // lấy width của div card-items-feedback
        clearInterval(autoScrollInterval);
        carousel.scrollLeft += btn.id === "left" ? -firtsCardWWidth : firtsCardWWidth;
        autoScrollInterval = setInterval(autoScroll, 3000);
    })
})
const dragStart = (e) =>{
    isDragging = true;
    carousel.classList.add('dragging');
    startX = e.pageX;
    startScrollLeft = carousel.scrollLeft;
}
const dragging  = (e) =>{
    if(!isDragging) return;
    carousel.scrollLeft = startScrollLeft - (e.pageX - startX);     
}
const dragStop = () =>{
    isDragging = false;
    carousel.classList.remove("dragging");
}
carousel.addEventListener("mousemove",dragging);
carousel.addEventListener("mousedown",dragStart);
document.addEventListener("mouseup",dragStop);
