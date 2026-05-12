const columns = document.querySelectorAll('.column');

columns.forEach(col => {
    col.addEventListener('click', () => {
        columns.forEach(c => c.style.transform = 'scale(1)');
        col.style.transform = 'scale(1.2)'; 
    });
});








