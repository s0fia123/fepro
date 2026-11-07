const openModal = document.getElementById('openModal');
const dropsModal = document.getElementById('dropsModal');
const closeModal = document.getElementById('closeModal');
const copyCode = document.getElementById('copyCode');

openModal.addEventListener('click', () => {
    dropsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

function hideModal() {
    dropsModal.classList.remove('active');
    document.body.style.overflow = '';
}

closeModal.addEventListener('click', hideModal);

// Закрытие при клике вне карточки
dropsModal.addEventListener('click', (e) => {
    if (e.target === dropsModal) {
        hideModal();
    }
});

// Закрытие клавишей Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hideModal();
    }
});

// Копирование промокода
copyCode.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText('GOITEENS-STYLE');

        copyCode.innerHTML = '✓ Copied!';
        
        setTimeout(() => {
            copyCode.innerHTML = '<span>▢</span> Copy Code';
        }, 2000);

    } catch (error) {
        copyCode.textContent = 'Copy failed';
    }
});
