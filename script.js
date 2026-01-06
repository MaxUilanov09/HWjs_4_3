const items = document.querySelectorAll('img');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(e => {
            const img = e.target;
            if (e.isIntersecting && img.classList !== 'active') { // check for intersection and not already observed
                img.classList = 'active';
                img.src = img.dataset.src;
                observer.unobserve(img); // stop observing if observed already
            }
        })
    }
)

const button = document.querySelector('button');

let downloadFlag = false; // flag for downloading

button.addEventListener('click', () => {
    downloadFlag = !downloadFlag; // true to false, false to true
    button.textContent = `${(downloadFlag) ? 'Stop' : 'Resume'} download`

    if (downloadFlag) {
        items.forEach(i => observer.observe(i));
    }
    else {
        items.forEach(i => observer.unobserve(i));
    }
})