function filterProducts(){
    const searchInput = document.getElementById('search').value.toLowerCase();
    const item = document.querySelectorAll('.item');
    item.forEach(card => {
        const productName = card.querySelector('span').textContent.toLowerCase();
        if (productName.includes(searchInput)){
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
});
}