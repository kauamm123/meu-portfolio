
function showPage(pageId) {
  // Esconde todas as páginas
  const pages = document.querySelectorAll(".page");

  pages.forEach((page) => {
    page.classList.add("hidden");
  });

  // Mostra a página selecionada
  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.remove("hidden");
  }

  // Atualiza o botão selecionado no menu
  const buttons = document.querySelectorAll(".nav-button");

  buttons.forEach((button) => {
    button.classList.remove("active");
  });

  const selectedButton = document.querySelector(
    `.nav-button[data-page="${pageId}"]`
  );

  if (selectedButton) {
    selectedButton.classList.add("active");
  }
}
