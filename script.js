// Atualiza o ano automaticamente no rodapé
document.addEventListener('DOMContentLoaded', () => {
    const anoAtualSpan = document.getElementById('ano-atual');
    if (anoAtualSpan) {
        anoAtualSpan.textContent = new Date().getFullYear();
    }
});