// Cada jogo salva o próprio recorde no localStorage.
// O menu lê a chave indicada em data-recorde e mostra o valor no card.
document.querySelectorAll('[data-recorde]').forEach((elemento) => {
    const recorde = Number(localStorage.getItem(elemento.dataset.recorde));
    elemento.textContent = recorde > 0
        ? `Recorde: ${recorde.toLocaleString('pt-BR')}`
        : 'Sem recorde ainda';
});
