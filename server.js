const themeToggle = document.getElementById("theme-toggle");
 
const  toggleTheme= ()=>{
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if(currentTheme === "dark"){
        document.documentElement.setAttribute("data-theme", 'light');
        localStorage.setItem('theme', 'light')
    }else{
          document.documentElement.setAttribute("data-theme", 'dark');
        localStorage.setItem('theme', 'dark')
    }
}

const saveTheme = localStorage.getItem('theme');
if(saveTheme==='dark'){
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.checked= true
}else{
     document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.checked= false
}

themeToggle.addEventListener('change', toggleTheme);