const { initializeApp } = require('firebase/app');
const { getFirestore, collection, writeBatch, doc } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: "AIzaSyD-ly0nI335qwwMBRIqihc-jXmkwVl4B0s",
  authDomain: "unibi-analytics.firebaseapp.com",
  projectId: "unibi-analytics",
  storageBucket: "unibi-analytics.firebasestorage.app",
  messagingSenderId: "1026573053294",
  appId: "1:1026573053294:web:ff7eaf9c3f5625fee7657f"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const carreras = [
  { nombre: 'Ing. de Sistemas', facultad: 'Ing. y Arquitectura' },
  { nombre: 'Ing. Civil', facultad: 'Ing. y Arquitectura' },
  { nombre: 'Derecho', facultad: 'Derecho' },
  { nombre: 'Administración', facultad: 'Ciencias Empresariales' },
  { nombre: 'Contabilidad', facultad: 'Ciencias Empresariales' },
  { nombre: 'Psicología', facultad: 'Humanidades' },
  { nombre: 'Educación', facultad: 'Humanidades' },
  { nombre: 'Medicina', facultad: 'Ciencias de la Salud' },
  { nombre: 'Enfermería', facultad: 'Ciencias de la Salud' },
  { nombre: 'Arquitectura', facultad: 'Ing. y Arquitectura' },
];

const nombres = ['Carlos','María','Juan','Ana','Luis','Sofia','Pedro','Rosa','Miguel','Carmen',
  'Jorge','Patricia','Roberto','Lucia','Diego','Valeria','Andres','Monica','Fernando','Claudia',
  'Ricardo','Isabel','Eduardo','Gabriela','Oscar','Natalia','Alejandro','Daniela','Sergio','Andrea'];

const apellidos = ['García','López','Martínez','Rodríguez','González','Pérez','Sánchez','Ramírez',
  'Torres','Flores','Rivera','Gómez','Díaz','Reyes','Cruz','Morales','Ortiz','Guerrero','Medina','Castro'];

const factores = ['Académico','Económico','Emocional'];
const modalidades = ['Presencial','Virtual','Híbrido'];
const financiamiento = ['Autofinanciado','Beca','Crédito educativo'];

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min, max) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(1));
}

function generarEstudiante(index, episodio) {
  const carrera = carreras[rand(0, carreras.length - 1)];
  const ciclo = rand(1, 8);
  const promedio = randFloat(7, 18);
  const asistencia = rand(40, 100);
  const cuotasMorosas = rand(0, 4);
  const creditos = rand(12, 24);
  const horasLms = randFloat(1, 20);
  const evalsDesaprobadas = rand(0, 5);

  // Calcular score de riesgo basado en variables reales
  let score = 0;
  if (promedio < 12) score += 35;
  else if (promedio < 14) score += 20;
  if (asistencia < 70) score += 30;
  else if (asistencia < 85) score += 15;
  if (cuotasMorosas > 0) score += cuotasMorosas * 8;
  if (evalsDesaprobadas > 2) score += 10;
  score = Math.min(score + rand(0, 10), 99);

  const nivelRiesgo = score >= 70 ? 'alto' : score >= 50 ? 'medio' : 'bajo';
  const factorPrincipal = score >= 50
    ? (promedio < 12 ? 'Académico' : asistencia < 70 ? 'Emocional' : 'Económico')
    : factores[rand(0, 2)];

  const nombre = nombres[rand(0, nombres.length - 1)];
  const apellido = apellidos[rand(0, apellidos.length - 1)];

  return {
    id: `EST-${episodio === 1 ? '1' : '2'}${String(index).padStart(3, '0')}`,
    nombre: `${nombre} ${apellido}`,
    codigo: `${episodio === 1 ? 'E1' : 'E2'}-${String(index).padStart(3, '0')}`,
    carrera: carrera.nombre,
    facultad: carrera.facultad,
    ciclo,
    modalidad: modalidades[rand(0, 2)],
    financiamiento: financiamiento[rand(0, 2)],
    promedio: promedio,
    asistencia,
    cuotasMorosas,
    creditos,
    horasLms,
    evalsDesaprobadas,
    score,
    nivelRiesgo,
    factorPrincipal,
    atendido: Math.random() > 0.7,
    episodio,
    semestre: '2026-I'
  };
}

async function cargarEpisodio(episodio, cantidad) {
  console.log(`\nCargando Episodio ${episodio} — ${cantidad} estudiantes...`);
  const estudiantes = [];
  for (let i = 1; i <= cantidad; i++) {
    estudiantes.push(generarEstudiante(i, episodio));
  }

  // Cargar en lotes de 500 (límite de Firestore)
  const batch = writeBatch(db);
  estudiantes.forEach(est => {
    const ref = doc(collection(db, 'estudiantes'), est.id);
    batch.set(ref, est);
  });
  await batch.commit();
  console.log(`✅ Episodio ${episodio} cargado: ${cantidad} registros`);
  return estudiantes;
}

async function calcularKPIs(estudiantes) {
  const total = estudiantes.length;
  const enRiesgo = estudiantes.filter(e => e.nivelRiesgo !== 'bajo').length;
  const ausentismo = estudiantes.filter(e => e.asistencia < 70).length;
  const mora = estudiantes.filter(e => e.cuotasMorosas > 0).length;
  const reprobados = estudiantes.filter(e => e.promedio < 12).length;
  const atendidos = estudiantes.filter(e => e.atendido).length;

  const kpis = {
    totalEstudiantes: total,
    totalRiesgo: enRiesgo,
    tasaDesercion: parseFloat(((enRiesgo / total) * 100).toFixed(1)),
    tasaAusentismo: parseFloat(((ausentismo / total) * 100).toFixed(1)),
    porcentajeMora: parseFloat(((mora / total) * 100).toFixed(1)),
    indiceReprobados: parseFloat(((reprobados / total) * 100).toFixed(1)),
    efectividadTutorias: parseFloat(((atendidos / Math.max(enRiesgo, 1)) * 100).toFixed(1)),
    tiempoRespuesta: 3.2,
    semestre: '2026-I',
    ultimaActualizacion: new Date().toISOString()
  };

  const batch = writeBatch(db);
  batch.set(doc(db, 'kpis', 'semestre-2026-1'), kpis);
  await batch.commit();
  console.log('\n📊 KPIs calculados y guardados:');
  console.log(`   Total estudiantes: ${kpis.totalEstudiantes}`);
  console.log(`   En riesgo: ${kpis.totalRiesgo} (${kpis.tasaDesercion}%)`);
  console.log(`   Ausentismo crítico: ${kpis.tasaAusentismo}%`);
  console.log(`   Mora financiera: ${kpis.porcentajeMora}%`);
  console.log(`   Efectividad tutorías: ${kpis.efectividadTutorias}%`);
}

async function main() {
  try {
    console.log('🚀 Iniciando carga de datos UniBI Analytics...');

    // Episodio 1: 500 estudiantes
    const ep1 = await cargarEpisodio(1, 500);
    await calcularKPIs(ep1);

    // Episodio 2: 500 estudiantes más
    const ep2 = await cargarEpisodio(2, 500);
    const todos = [...ep1, ...ep2];
    await calcularKPIs(todos);

    console.log('\n✅ ¡Todo listo! 1000 estudiantes cargados en Firebase.');
    console.log('   Episodio 1: 500 registros (E1-001 a E1-500)');
    console.log('   Episodio 2: 500 registros (E2-001 a E2-500)');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

main();