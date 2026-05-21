  const menuBtn = document.querySelector(".menu-btn");
    const links = document.querySelector(".links");
    menuBtn.onclick = () => {
      links.classList.toggle("active");
    };