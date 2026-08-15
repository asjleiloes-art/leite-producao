import {SITE} from "./config.js";const $=s=>document.querySelector(s);$("#sellerForm").onsubmit=e=>{e.preventDefault();let msg=`Olá! Quero anunciar um animal no Shopping Leite & Produção.

Nome: ${$("#owner").value}
Telefone: ${$("#phone").value}
Cidade/UF: ${$("#sellerCity").value}
Animal: ${$("#animalName").value}
Raça: ${$("#sellerBreed").value}
Categoria: ${$("#sellerCategory").value}
Informação principal: ${$("#sellerInfo").value||"-"}
Valor pretendido: ${$("#sellerPrice").value||"-"}
Observações: ${$("#sellerNotes").value||"-"}`;window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`,"_blank")};
