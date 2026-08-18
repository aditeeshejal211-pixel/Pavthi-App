// Simple behaviour: fill preview and export PDF. Serial stored in localStorage.
const orgName = document.getElementById('orgName');
const dateInput = document.getElementById('date');
const serialInput = document.getElementById('serial');
const payerInput = document.getElementById('payer');
const amountInput = document.getElementById('amount');
const notesInput = document.getElementById('notes');

function uppercaseValue(field){
  if(!field) return;
  const next = field.value.toUpperCase();
  if(field.value !== next){
    field.value = next;
  }
}

orgName.addEventListener('input', () => uppercaseValue(orgName));
payerInput.addEventListener('input', () => uppercaseValue(payerInput));
notesInput.addEventListener('input', () => uppercaseValue(notesInput));

const previewBtn = document.getElementById('previewBtn');
const printBtn = document.getElementById('printBtn');
const downloadBtn = document.getElementById('downloadBtn');

const rOrg = document.getElementById('orgDisplay');
const rDate = document.getElementById('rDate');
const rSerial = document.getElementById('rSerial');
const rAmount = document.getElementById('rAmount');
const rPayer = document.getElementById('rPayer');
const rNotes = document.getElementById('rNotes');

function loadSerial(){
  const s = localStorage.getItem('pavtiSerial')||'1';
  serialInput.value = s;
}

function saveSerial(n){
  localStorage.setItem('pavtiSerial', String(n));
}

function formatDate(d){
  if(!d) return '--/--/----';
  const dt = new Date(d);
  return dt.toLocaleDateString('en-GB');
}

function render(){
  uppercaseValue(orgName);
  uppercaseValue(payerInput);
  uppercaseValue(notesInput);

  rOrg.textContent = orgName.value || 'तुमचे संस्थेचे नाव';
  rDate.textContent = dateInput.value ? formatDate(dateInput.value) : formatDate(new Date());
  rSerial.textContent = serialInput.value ? serialInput.value.padStart(3,'0') : '000';
  rAmount.textContent = amountInput.value ? Number(amountInput.value).toFixed(2) : '0.00';
  rPayer.textContent = payerInput.value || '--';
  rNotes.textContent = notesInput.value || '--';
}

previewBtn.addEventListener('click', ()=>{
  render();
  const current = Number(serialInput.value)||1;
  saveSerial(current);
  alert('पुन्हा पाहणी केली');
});

printBtn.addEventListener('click', ()=>{
  render();
  window.print();
});

downloadBtn.addEventListener('click', ()=>{
  render();
  const el = document.getElementById('receipt');
  const opt = { margin:0.4, filename:`pavti_${serialInput.value||'000'}.pdf`, image:{type:'jpeg',quality:0.98}, html2canvas:{scale:2}, jsPDF:{unit:'in',format:'a4',orientation:'portrait'}};
  html2pdf().set(opt).from(el).save();
  // increment serial for convenience
  const next = (Number(serialInput.value)||1) + 1;
  serialInput.value = next;
  saveSerial(next);
});

// init
loadSerial();
// default date to today
dateInput.valueAsDate = new Date();
render();
