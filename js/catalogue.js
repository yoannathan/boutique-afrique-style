const products = [
  {name:'Robe Baobab', description:'Une coupe élégante aux motifs chaleureux.', price:'45 000 FCFA', icon:'◈'},
  {name:'Sac Niani', description:'Un accessoire pratique tissé à la main.', price:'25 000 FCFA', icon:'◇'},
  {name:'Chemise Kente', description:'Une pièce colorée pour un style affirmé.', price:'30 000 FCFA', icon:'✦'},
  {name:'Bracelet Sira', description:'Des perles choisies pour une touche raffinée.', price:'8 000 FCFA', icon:'◉'},
  {name:'Pagne Terre Rouge', description:'Un tissu vibrant pour vos créations.', price:'18 000 FCFA', icon:'◆'},
  {name:'Panier Soleil', description:'Un panier artisanal durable et décoratif.', price:'22 000 FCFA', icon:'○'}
];
const grid = document.querySelector('#product-grid');
if (grid) grid.innerHTML = products.map(product => `<article class="product-card"><div class="product-visual" aria-hidden="true">${product.icon}</div><div class="product-card-content"><h2>${product.name}</h2><p>${product.description}</p><p class="price">${product.price}</p></div></article>`).join('');
