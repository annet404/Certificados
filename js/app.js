// ─────────────────────────────────────────
//  GENERADOR DE CERTIFICADOS — app.js
// ─────────────────────────────────────────

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
];

// Referencias a los inputs del panel
const inputs = {
  studentName:    document.getElementById('studentName'),
  courseName:     document.getElementById('courseName'),
  orgName:        document.getElementById('orgName'),
  instructorName: document.getElementById('instructorName'),
  issueDate:      document.getElementById('issueDate'),
  logoInput:      document.getElementById('logoInput'),
};

// Referencias a los elementos del certificado
const cert = {
  studentName: document.getElementById('certStudentName'),
  courseName:  document.getElementById('certCourseName'),
  orgName:     document.getElementById('certOrgName'),
  instructor:  document.getElementById('certInstructor'),
  date:        document.getElementById('certDate'),
  logo:        document.getElementById('certLogo'),
};

// ── Actualizar certificado ──────────────
function updateCert() {
  const student = inputs.studentName.value.trim();
  const course  = inputs.courseName.value.trim();
  const org     = inputs.orgName.value.trim();
  const instr   = inputs.instructorName.value.trim();
  const rawDate = inputs.issueDate.value;

  cert.studentName.textContent = student || 'Nombre del Alumno';
  cert.courseName.textContent  = course  || 'Nombre del Curso';
  cert.orgName.textContent     = org     || 'Nombre de la Organización';
  cert.instructor.textContent  = instr   || '—';

  if (rawDate) {
    const [y, m, d] = rawDate.split('-');
    cert.date.textContent = `${parseInt(d)} de ${MESES[parseInt(m) - 1]} de ${y}`;
  } else {
    cert.date.textContent = '—';
  }
}

// ── Manejar subida de logo ──────────────
function handleLogo(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (ev) => {
    const src = ev.target.result;

    // Preview en el panel
    const preview = document.getElementById('logoPreview');
    preview.src = src;
    preview.style.display = 'block';
    document.getElementById('logoPlaceholder').style.display = 'none';

    // Logo en el certificado
    cert.logo.src = src;
    cert.logo.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

// ── Listeners ──────────────────────────
inputs.studentName.addEventListener('input', updateCert);
inputs.courseName.addEventListener('input', updateCert);
inputs.orgName.addEventListener('input', updateCert);
inputs.instructorName.addEventListener('input', updateCert);
inputs.issueDate.addEventListener('input', updateCert);
inputs.logoInput.addEventListener('change', handleLogo);

document.getElementById('btnUpdate').addEventListener('click', updateCert);
document.getElementById('btnPrint').addEventListener('click', () => window.print());

// ── Fecha de hoy por defecto ────────────
inputs.issueDate.value = new Date().toISOString().split('T')[0];
updateCert();
