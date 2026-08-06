const restaurantConfig = {
  demoMode: true,
  name: 'La Trattoria',
  city: 'Salto',
  country: 'Uruguay',
  address: '',
  phone: '',
  whatsappNumber: '',
  instagramHandle: '@latrattoria.salto',
  instagramUrl: 'https://www.instagram.com/latrattoria.salto/',
  googleMapsUrl: 'https://www.google.com/maps/place/La+Trattoria/@-31.3872215,-57.9664737,17.25z/data=!4m6!3m5!1s0x95addd2b6aa2e6bf:0xf1ae45970dfe5be4!8m2!3d-31.3875268!4d-57.9660589!16s%2Fg%2F11ckxy06y6',
  googleRating: '4,5',
  googleReviews: '+2.900',
  tripadvisorRating: '4,2',
  openingHours: '',
  currency: '$',
  seo: {
    title: 'La Trattoria | Restaurante en Salto, Uruguay',
    description: 'Restaurante en Salto con propuesta gastronómica italiana e internacional. Conocé La Trattoria, explorá el menú y reservá tu mesa.'
  }
};


// Contenido demostrativo: reemplazar por el menú y precios oficiales antes de publicar.
const menuData = [
  { name:'Burrata de estación', description:'Tomates asados, albahaca fresca y aceite de oliva.', price: 690, category:'Entradas', tag:'Recomendado', image:'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=900&q=80' },
  { name:'Risotto al funghi', description:'Arroz cremoso, hongos salteados y parmesano.', price: 840, category:'Pastas', tag:'Especialidad', image:'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80' },
  { name:'Tagliatelle della casa', description:'Pasta fresca, salsa de tomates y hierbas.', price: 790, category:'Pastas', image:'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=900&q=80' },
  { name:'Pizza mediterránea', description:'Mozzarella, vegetales grillados y aceitunas.', price: 760, category:'Pizzas', image:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80' },
  { name:'Bife a la brasa', description:'Corte seleccionado, papines dorados y salsa de vino.', price: 980, category:'Carnes', tag:'Recomendado', image:'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80' },
  { name:'Chivito de la casa', description:'Carne, jamón, queso y guarnición de estación.', price: 890, category:'Chivitos', image:'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80' },
  { name:'Pesca del día', description:'Preparación sugerida por nuestro equipo de cocina.', price: 920, category:'Pescados', image:'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80' },
  { name:'Tiramisú clásico', description:'Cacao, café y una crema delicada.', price: 490, category:'Postres', image:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80' },
  { name:'Aperitivo italiano', description:'Selección demostrativa de la barra.', price: 420, category:'Bebidas', image:'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80' }
];


const galleryData = [
  ['Pasta fresca','https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85'],
  ['Mesa preparada','https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85'],
  ['Pizza artesanal','https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=85'],
  ['Cocina italiana','https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=85'],
  ['Detalle de postre','https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=85'],
  ['Brindis','https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=85']
];


// Textos de muestra. Sustituir por reseñas verificadas antes de publicación.
const reviewsData = [
  { quote:'Un espacio pensado para alargar la conversación y disfrutar cada plato.', context:'Opinión de ejemplo · Demo' },
  { quote:'Cálida atención, una mesa cuidada y sabores para volver a descubrir.', context:'Opinión de ejemplo · Demo' },
  { quote:'Una experiencia que combina tradición, calidad y momentos compartidos.', context:'Opinión de ejemplo · Demo' }
];


const config = restaurantConfig;
const $ = s => document.querySelector(s); const money = n => `${config.currency}${n.toLocaleString('es-UY')}`; let cart=[];
document.title=config.seo.title; $('#year').textContent=new Date().getFullYear(); if(!config.demoMode) $('#demo-badge').remove();
const cats=['Todos','Entradas','Pastas','Pizzas','Carnes','Chivitos','Pescados','Postres','Bebidas']; let active='Todos';
$('#filters').innerHTML=cats.map(x=>`<button class="${x===active?'active':''}" data-cat="${x}">${x}</button>`).join('');
function renderMenu(){const data=active==='Todos'?menuData:menuData.filter(x=>x.category===active); $('#menuGrid').innerHTML=data.map((x,i)=>`<article class="menu-card"><img src="${x.image}" alt="Plato demostrativo: ${x.name}" loading="lazy"><div class="menu-card-content">${x.tag?`<span class="tag">${x.tag}</span>`:''}<div class="dish-top"><h3>${x.name}</h3><span class="price">${money(x.price)}</span></div><p>${x.description}</p><button class="add" data-index="${menuData.indexOf(x)}">Agregar +</button></div></article>`).join('')}
renderMenu(); $('#filters').addEventListener('click',e=>{if(!e.target.dataset.cat)return;active=e.target.dataset.cat;document.querySelectorAll('.filters button').forEach(b=>b.classList.toggle('active',b.dataset.cat===active));renderMenu()});
const catCards=[['PASTAS','Recetas que combinan tradición, sabor y productos seleccionados.'],['PIZZAS','Masa, fuego y detalles que invitan a compartir.'],['CARNES','Cortes y cocciones para disfrutar sin apuro.'],['CHIVITOS','Un clásico local reinterpretado con cuidado.'],['PESCADOS','Propuestas ligeras inspiradas en cada temporada.'],['POSTRES','El cierre perfecto para una gran sobremesa.']];
$('#categoryGrid').innerHTML=catCards.map((x,i)=>`<article class="cat-card"><img src="${menuData[(i+1)%menuData.length].image}" alt="${x[0]}" loading="lazy"><div><h3>${x[0]}</h3><p>${x[1]}</p></div></article>`).join('');
$('#galleryGrid').innerHTML=galleryData.map(([alt,url])=>`<figure><img src="${url}" alt="${alt}" loading="lazy"></figure>`).join(''); $('#instaGrid').innerHTML=galleryData.map(([alt,url])=>`<img src="${url}" alt="${alt}" loading="lazy">`).join('');
$('#reviewGrid').innerHTML=reviewsData.map(x=>`<article><blockquote>“${x.quote}”</blockquote><p>${x.context}</p></article>`).join('');
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3400)}
function renderCart(){const total=cart.reduce((a,x)=>a+x.price*x.qty,0);$('#cartCount').textContent=cart.reduce((a,x)=>a+x.qty,0);$('#cartTotal').textContent=money(total);$('#cartItems').innerHTML=cart.length?cart.map(x=>`<div class="cart-item"><div><b>${x.name}</b><br><small>${money(x.price)} c/u</small></div><div class="qty"><button data-q="-" data-id="${x.name}">−</button>${x.qty}<button data-q="+" data-id="${x.name}">+</button></div></div>`).join(''):'<p style="color:#756e66">Todavía no agregaste ningún plato.</p>'}
document.addEventListener('click',e=>{const add=e.target.closest('.add');if(add){const item=menuData[+add.dataset.index], found=cart.find(x=>x.name===item.name);found?found.qty++:cart.push({...item,qty:1});renderCart();toast(`${item.name} fue agregado al pedido`)}const q=e.target.dataset.q;if(q){const item=cart.find(x=>x.name===e.target.dataset.id);item.qty+=q==='+'?1:-1;if(item.qty===0)cart=cart.filter(x=>x!==item);renderCart()}});
$('#cartButton').onclick=()=>$('#cart').classList.add('open');$('#closeCart').onclick=()=>$('#cart').classList.remove('open');
function whatsapp(message){if(!config.whatsappNumber)return toast('Función disponible en la versión final.');window.open(`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`,'_blank','noopener')}
$('#whatsappOrder').onclick=()=>{if(!cart.length)return toast('Agregá al menos un plato a tu pedido.');const lines=cart.map(x=>`• ${x.qty}x ${x.name}`).join('\n');whatsapp(`Hola ${config.name} 👋\n\nQuisiera realizar el siguiente pedido:\n\n${lines}\n\nTotal estimado: ${money(cart.reduce((a,x)=>a+x.price*x.qty,0))}\n\n¿Podrían confirmarme disponibilidad y tiempo estimado?`)};
$('#reservationForm').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);whatsapp(`Hola ${config.name} 👋\n\nQuisiera solicitar una reserva.\n\nNombre: ${d.get('name')}\nFecha: ${d.get('date')}\nHora: ${d.get('time')}\nPersonas: ${d.get('people')}\nComentarios: ${d.get('notes')||'-'}\n\n¿Podrían confirmarme disponibilidad?`)};
document.querySelectorAll('.reserve-link').forEach(x=>x.onclick=()=>$('#reservas').scrollIntoView());document.querySelectorAll('.location-link').forEach(x=>x.onclick=()=>config.googleMapsUrl?window.open(config.googleMapsUrl,'_blank'):toast('Ubicación disponible al configurar Google Maps.'));$('#callLink').onclick=()=>config.phone?location.href=`tel:${config.phone}`:toast('Teléfono disponible en la versión final.');$('#instagramLink').onclick=()=>config.instagramUrl?window.open(config.instagramUrl,'_blank'):toast('Instagram disponible al configurar el enlace.');$('#reviewsLink').onclick=()=>config.googleMapsUrl?window.open(config.googleMapsUrl,'_blank','noopener'):toast('Enlace a opiniones disponible en la versión final.');$('#fullMenu').onclick=()=>toast('El menú completo se incorporará con información oficial.');$('#whatsappFloat').onclick=()=>whatsapp(`Hola ${config.name} 👋\n\nQuisiera realizar una consulta.`);
$('#galleryGrid').onclick=e=>{if(e.target.tagName!=='IMG')return;$('#lightbox img').src=e.target.src;$('#lightbox img').alt=e.target.alt;$('#lightbox').classList.add('open')};$('#lightbox').onclick=()=>$('#lightbox').classList.remove('open');
const header=$('#header'),hamb=$('.hamb');hamb.onclick=()=>{header.classList.toggle('menu-open');hamb.setAttribute('aria-expanded',header.classList.contains('menu-open'))};document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>header.classList.remove('menu-open'));window.addEventListener('scroll',()=>{header.classList.toggle('scrolled',scrollY>30);$('#whatsappFloat').classList.toggle('show',scrollY>350)});
renderCart();