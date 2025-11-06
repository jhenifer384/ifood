document.addEventListener("DOMContentLoaded", () => {
  console.log("🍔 iFood Framework carregado com sucesso!");
  
  const buttons = document.querySelectorAll('.button-ifood');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      alert("Pedido realizado com sucesso! 🚀");
    });
  });
});
