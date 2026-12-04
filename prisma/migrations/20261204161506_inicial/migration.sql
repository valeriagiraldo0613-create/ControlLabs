-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" VARCHAR(255) NOT NULL,
    "nombre" VARCHAR(150) NOT NULL,
    "rol" VARCHAR(20) NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "password_hash" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rooms" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nombre" VARCHAR(100) NOT NULL,
    "bloque" VARCHAR(50) NOT NULL,
    "capacidad_pcs" INTEGER NOT NULL,
    "estado" VARCHAR(20) NOT NULL DEFAULT 'OPERATIVO',

    CONSTRAINT "rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "equipment" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "placa_sena" VARCHAR(50) NOT NULL,
    "codigo_activo" VARCHAR(100) NOT NULL,
    "tipo" VARCHAR(50) NOT NULL,
    "room_id" UUID NOT NULL,
    "estado" VARCHAR(20) NOT NULL DEFAULT 'OPERATIVO',

    CONSTRAINT "equipment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "loans" (
    "id" BIGSERIAL NOT NULL,
    "room_id" UUID NOT NULL,
    "instructor_id" UUID NOT NULL,
    "guarda_id" UUID NOT NULL,
    "numero_pc" INTEGER NOT NULL,
    "estado" VARCHAR(24) NOT NULL DEFAULT 'PENDIENTE_APROBACION',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "accepted_at" TIMESTAMPTZ(6),

    CONSTRAINT "loans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "loan_equipment" (
    "loan_id" BIGINT NOT NULL,
    "equipment_id" UUID NOT NULL,
    "assigned_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "returned_at" TIMESTAMPTZ(6),

    CONSTRAINT "loan_equipment_pkey" PRIMARY KEY ("loan_id","equipment_id")
);

-- CreateTable
CREATE TABLE "incidents" (
    "id" BIGSERIAL NOT NULL,
    "equipment_id" UUID NOT NULL,
    "reported_by" UUID NOT NULL,
    "descripcion" TEXT NOT NULL,
    "prioridad" VARCHAR(10) NOT NULL,
    "estado" VARCHAR(16) NOT NULL DEFAULT 'PENDIENTE',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "incidents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "rooms_nombre_key" ON "rooms"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "equipment_placa_sena_key" ON "equipment"("placa_sena");

-- CreateIndex
CREATE UNIQUE INDEX "equipment_codigo_activo_key" ON "equipment"("codigo_activo");

-- CreateIndex
CREATE INDEX "idx_loans_room_created" ON "loans"("room_id", "created_at" DESC);

-- CreateIndex
CREATE INDEX "idx_incidents_equipment_status" ON "incidents"("equipment_id", "estado");

-- AddForeignKey
ALTER TABLE "equipment" ADD CONSTRAINT "equipment_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_instructor_id_fkey" FOREIGN KEY ("instructor_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_guarda_id_fkey" FOREIGN KEY ("guarda_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loan_equipment" ADD CONSTRAINT "loan_equipment_loan_id_fkey" FOREIGN KEY ("loan_id") REFERENCES "loans"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loan_equipment" ADD CONSTRAINT "loan_equipment_equipment_id_fkey" FOREIGN KEY ("equipment_id") REFERENCES "equipment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "incidents" ADD CONSTRAINT "incidents_equipment_id_fkey" FOREIGN KEY ("equipment_id") REFERENCES "equipment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "incidents" ADD CONSTRAINT "incidents_reported_by_fkey" FOREIGN KEY ("reported_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
