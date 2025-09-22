// year set
document.getElementById('year').textContent = new Date().getFullYear();

function openModal(id){
  const modal = document.getElementById('modal');
  const content = document.getElementById('modalContent');
  const data = {
    proj1: {title:'Sales Forecasting', text:'Full details: time-series pipeline, evaluation, API for predictions.'},
    proj2: {title:'Dairy Delight', text:"Admin panel for order management, product listings, and dashboards. Tech: React, Node, MongoDB."},
    proj3: {title:'Image Classifier', text:'Transfer learning + Flask API + Docker.'},
    proj4: {title:'EDA Dashboard', text:'Plotly dash app, user filters, and exportable charts.'}
  };
  const p = data[id];
  content.innerHTML = `
  <h3 style="margin-top:0">${p.title}</h3>
  <p style="color:var(--muted)">${p.text}</p>
`;  modal.style.display = 'flex';
}
function closeModal(){document.getElementById('modal').style.display='none'}

/*function submitContact(e){
  e.preventDefault();
  const Name = document.getElementById('name').value.trim();
  const Email = document.getElementById('email').value.trim();
  const Msg = document.getElementById('message').value.trim();
  const status = document.getElementById('formStatus');
  if(!name||!email||!msg){status.textContent = 'Fill all fields.'; return}
  status.textContent = 'Thanks! Message prepared — you can email me at harshal@example.com';
  const summary = Name: ${name}\nEmail: ${email}\nMessage: ${msg}
  navigator.clipboard?.writeText(summary).catch(()=>{});
  e.target.reset();
}

function copyEmail(){
  navigator.clipboard?.writeText('harshal@example.com');
  const status = document.getElementById('formStatus');
  status.textContent = 'Email copied to clipboard';
  setTimeout(()=>status.textContent='',2200);
}

// theme toggle
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', ()=>{
  if(document.documentElement.style.filter === 'invert(1)'){
    document.documentElement.style.filter = '';
  } else {
    document.documentElement.style.filter = 'invert(1) hue-rotate(180deg)';
  }
});

// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',(e)=>{
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if(t) t.scrollIntoView({behavior:'smooth',block:'start'});
  })
}); */
function submitContact(e) {
    e.preventDefault();

    const Name = document.getElementById('name').value.trim();
    const Email = document.getElementById('email').value.trim();
    const Msg = document.getElementById('message').value.trim();
    const status = document.getElementById('formStatus');

    if(!Name || !Email || !Msg) {
        status.textContent = 'Fill all fields.';
        return;
    }

    const summary = Name ('name').Email('email').Message ('msg');
    // Copy to clipboard
    navigator.clipboard?.writeText(summary).catch(()=>{});

    status.textContent = 'Thanks! Message prepared and copied to clipboard.';

    e.target.reset();
}

// Optional: copy email button
function copyEmail() {
    navigator.clipboard?.writeText("harshal@example.com").then(()=>{
        alert("Email copied to clipboard!");
    }).catch(()=>{
        alert("Failed to copy email.");
    });
}

// Footer year auto-update
document.getElementById('year').textContent = new Date().getFullYear();