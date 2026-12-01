// ANIMASI LOGO 
document.addEventListener('DOMContentLoaded', () => {
    const svg = document.querySelector('.u-svg');
    const arms = svg.querySelectorAll('.u-arm');

    arms.forEach(arm => {
        const length = arm.getTotalLength();
        arm.style.strokeDasharray = length;
        arm.style.strokeDashoffset = length;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                svg.classList.add('in-view');
                observer.unobserve(svg); 
            }
        });
    }, { threshold: 0.4 });

    observer.observe(svg);
});