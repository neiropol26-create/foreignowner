document.addEventListener('DOMContentLoaded', () => {
    const panels = document.querySelectorAll('.panel');
    
    const observerOptions = {
        threshold: 0.6 // Активируем, когда панель видна на 60%
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Удаляем активный класс у всех и даем текущему
                panels.forEach(p => p.classList.remove('active'));
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    panels.forEach(panel => {
        observer.observe(panel);
    });
});