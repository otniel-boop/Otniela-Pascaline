const modules = {
  pessoal:{title:"Vida pessoal",intro:"Um espaço para organizares a tua rotina e acompanhares o teu crescimento.",items:["Agenda e calendário","Tarefas e hábitos","Objectivos e projectos","Diário pessoal","Calendário menstrual opcional e privado"],notice:"Os dados pessoais e de saúde só deverão ser guardados depois da implementação de autenticação, consentimento e controlos de privacidade."},
  financas:{title:"Educação e gestão financeira",intro:"Aprende a conhecer, organizar e acompanhar o teu dinheiro.",items:["Registo de receitas e despesas","Orçamento mensal","Metas de poupança","Gestão de dívidas","Calculadoras financeiras","Relatórios e evolução"],notice:"Esta versão apresenta a estrutura visual. O armazenamento privado e os cálculos persistentes serão ligados à base de dados numa fase seguinte."},
  fe:{title:"Bíblia e espiritualidade",intro:"Um espaço para leitura, estudo, oração e reflexão.",items:["Antigo Testamento","Novo Testamento","Pesquisa por livro, capítulo e versículo","Plano de leitura bíblica","Versículo do dia","Diário de oração e favoritos"],notice:"A Bíblia integral será integrada com uma tradução de domínio público ou licenciada. Este protótipo ainda não contém o texto bíblico."},
  estudos:{title:"Estudos e formações",intro:"Descobre caminhos de aprendizagem alinhados com os teus interesses.",items:["Contabilidade e finanças","Excel, Power BI e tecnologia","Empreendedorismo e gestão","Línguas estrangeiras","Comunicação e oratória","Bolsas e cursos recomendados"],notice:"As formações serão identificadas como próprias ou externas, com informação sobre preço, entidade formadora e certificação quando disponível."},
  jogos:{title:"Jogos de educação financeira",intro:"Aprende a tomar decisões financeiras através de desafios e simulações.",items:["Minha primeira mesada","Dona do meu orçamento","Desafio dos 100 mil Kz","Compradora inteligente","Pequena empresária","Investidora iniciante — simulação"],notice:"Os jogos usarão dinheiro fictício e terão objectivos educativos. Não serão apostas nem investimentos com dinheiro real."},
  lojas:{title:"Mercado OTNIELA",intro:"Um espaço para descobrir produtos e apoiar negócios liderados por mulheres.",items:["Loja oficial OTNIELA","Lojas de empreendedoras","Catálogos e produtos","Perfis de vendedoras","Encomendas e acompanhamento","Área de gestão comercial"],notice:"O marketplace exigirá regras de vendedores, moderação, pagamentos seguros, política de devolução e tratamento de dados."},
  assistente:{title:"OTNIELA IA",intro:"Uma assistente para apoiar a aprendizagem, a organização e o desenvolvimento pessoal.",items:["Apoio ao estudo","Explicações financeiras","Planeamento de rotina","Sugestões de formação","Acompanhamento de objectivos"],notice:"A IA será ligada através de um serviço seguro no servidor. Não coloques chaves de API neste site ou em ficheiros JavaScript públicos."},
  documentos:{title:"Documentos",intro:"Um espaço para organizar materiais e ficheiros importantes.",items:["Materiais de estudo","Documentos pessoais","Comprovativos e recibos","Ficheiros dos projectos"],notice:"O arquivo privado será implementado com permissões individuais e armazenamento protegido."}
};

const contentView = document.getElementById("contentView");
const homeSections = [...document.querySelectorAll(".welcome-panel,.section-heading,.module-grid,.admin-note")];
const title = document.getElementById("viewTitle");
const intro = document.getElementById("viewIntro");
const features = document.getElementById("viewFeatures");
const notice = document.getElementById("viewNotice");

function showModule(key){
  const data = modules[key];
  if(!data) return;
  homeSections.forEach(el => el.classList.add("hidden"));
  contentView.classList.remove("hidden");
  title.textContent = data.title;
  intro.textContent = data.intro;
  features.replaceChildren(...data.items.map(item => {
    const el = document.createElement("div");
    el.className = "feature-item";
    el.textContent = item;
    return el;
  }));
  notice.textContent = data.notice;
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded","false");
  window.scrollTo({top:0,behavior:"smooth"});
}
function showHome(){
  contentView.classList.add("hidden");
  homeSections.forEach(el => el.classList.remove("hidden"));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click",() => showModule(btn.dataset.go)));
document.querySelectorAll("[data-view]").forEach(link => link.addEventListener("click",e => {e.preventDefault(); if(link.dataset.view==="inicio") showHome(); else showModule(link.dataset.view);}));
document.getElementById("backHome").addEventListener("click",showHome);
document.getElementById("menuToggle").addEventListener("click",() => {
  const nav = document.getElementById("mainNav");
  nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded",nav.classList.contains("open") ? "true":"false");
});
