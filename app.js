document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(e=>new bootstrap.Tooltip(e));
document.querySelectorAll('[data-bs-toggle="popover"]').forEach(e=>new bootstrap.Popover(e));
document.getElementById('ficha')?.addEventListener('show.bs.modal',e=>{
  const d=e.relatedTarget.dataset;
  for(const k of ['nombre','detalle','precio']) document.getElementById('f-'+k).textContent=d[k];
  document.getElementById('f-img').src=d.img;
  document.getElementById('f-img').alt=d.nombre;
});
const form=document.getElementById('consulta');
form?.addEventListener('submit',e=>{
  e.preventDefault();
  const ok=form.checkValidity();
  form.classList.toggle('was-validated',!ok);
  if(ok){bootstrap.Modal.getOrCreateInstance('#enviado').show();form.reset();}
});
form?.addEventListener('reset',()=>form.classList.remove('was-validated'));
