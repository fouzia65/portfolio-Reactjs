const section = document.querySelector('#my-work')
const observer = new IntersectionObserver((entries)=>{
    console.log(entries)
}, {})
observer.observe(section)