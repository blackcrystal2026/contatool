import { PrismaClient } from '@prisma/client';

// Instanciamos el cliente
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando poblamiento de datos (Seeding)...');

  // 1. Crear PAÍS: Colombia
  // Usamos 'upsert' para que si ya existe, no lo duplique ni falle.
  const colombia = await prisma.pais.upsert({
    where: { codigo: 'CO' },
    update: {},
    create: {
      nombre: 'Colombia',
      codigo: 'CO',
    },
  });
  console.log(`✅ País creado: ${colombia.nombre}`);

  // 2. Crear DEPARTAMENTO: Nariño
  const narino = await prisma.departamento.findFirst({
    where: { codigo: '52', paisId: colombia.id },
  });

  let depId;

  if (!narino) {
    const newDep = await prisma.departamento.create({
      data: {
        nombre: 'Nariño',
        codigo: '52',
        paisId: colombia.id,
      },
    });
    depId = newDep.id;
    console.log(`✅ Departamento creado: Nariño`);
  } else {
    depId = narino.id;
    console.log(`ℹ️ Departamento Nariño ya existía.`);
  }

  // 3. Crear MUNICIPIO: Pasto
  const pasto = await prisma.municipio.findFirst({
    where: { codigo: '001', departamentoId: depId },
  });

  if (!pasto) {
    await prisma.municipio.create({
      data: {
        nombre: 'San Juan de Pasto',
        codigo: '001',
        departamentoId: depId,
      },
    });
    console.log(`✅ Municipio creado: Pasto`);
  } else {
    console.log(`ℹ️ Municipio Pasto ya existía.`);
  }

  // Aquí podrías agregar un bucle para cargar TODOS los municipios de Colombia desde un JSON
}

main()
  .catch((e) => {
    console.error('❌ Error en el seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
