import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1715000000000 implements MigrationInterface {
    name = 'InitialSchema1715000000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Create Enums
        await queryRunner.query(`CREATE TYPE "users_role_enum" AS ENUM('admin', 'barber', 'client')`);
        await queryRunner.query(`CREATE TYPE "bookings_status_enum" AS ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no_show')`);
        await queryRunner.query(`CREATE TYPE "queue_entries_status_enum" AS ENUM('waiting', 'in_progress', 'completed', 'cancelled')`);
        await queryRunner.query(`CREATE TYPE "loyalty_cards_tier_enum" AS ENUM('bronze', 'silver', 'gold', 'platinum')`);
        await queryRunner.query(`CREATE TYPE "notifications_type_enum" AS ENUM('sms_reminder', 'email_confirmation', 'loyalty_update')`);
        await queryRunner.query(`CREATE TYPE "notifications_status_enum" AS ENUM('pending', 'sent', 'failed')`);
        await queryRunner.query(`CREATE TYPE "payments_status_enum" AS ENUM('pending', 'paid', 'refunded', 'failed')`);

        // Create Tables
        await queryRunner.query(`
            CREATE TABLE "users" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,
                "email" character varying NOT NULL,
                "password_hash" character varying NOT NULL,
                "full_name" character varying NOT NULL,
                "role" "users_role_enum" NOT NULL DEFAULT 'client',
                CONSTRAINT "UQ_97672df88f7839740623e92611d" UNIQUE ("email"),
                CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")
            )
        `);

        await queryRunner.query(`
            CREATE TABLE "barbers" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,
                "user_id" uuid NOT NULL,
                "specialties" text,
                "working_hours" jsonb,
                "is_active" boolean NOT NULL DEFAULT true,
                CONSTRAINT "REL_76329736869460980457632973" UNIQUE ("user_id"),
                CONSTRAINT "PK_c8416b9fc6f907b7433a3ffb1c0" PRIMARY KEY ("id")
            )
        `);

        await queryRunner.query(`
            CREATE TABLE "clients" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,
                "user_id" uuid NOT NULL,
                "phone_number" character varying NOT NULL,
                "visit_count" integer NOT NULL DEFAULT 0,
                "notes" text,
                CONSTRAINT "REL_97672df88f7839740623e92611" UNIQUE ("user_id"),
                CONSTRAINT "PK_f907b7433a3ffb1c0c8416b9fc6" PRIMARY KEY ("id")
            )
        `);

        await queryRunner.query(`
            CREATE TABLE "services" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,
                "name" character varying NOT NULL,
                "duration" integer NOT NULL,
                "price" numeric(10,2) NOT NULL,
                "category" character varying NOT NULL,
                CONSTRAINT "PK_b1c0c8416b9fc6f907b7433a3ff" PRIMARY KEY ("id")
            )
        `);

        await queryRunner.query(`
            CREATE TABLE "bookings" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,
                "barber_id" uuid NOT NULL,
                "client_id" uuid NOT NULL,
                "service_id" uuid NOT NULL,
                "scheduled_at" TIMESTAMP NOT NULL,
                "status" "bookings_status_enum" NOT NULL DEFAULT 'pending',
                CONSTRAINT "PK_433a3ffb1c0c8416b9fc6f907b7" PRIMARY KEY ("id")
            )
        `);

        // Indexes
        await queryRunner.query(`CREATE INDEX "idx_user_email" ON "users" ("email") `);
        await queryRunner.query(`CREATE INDEX "idx_client_phone" ON "clients" ("phone_number") `);
        await queryRunner.query(`CREATE INDEX "idx_booking_schedule" ON "bookings" ("scheduled_at") `);

        // Foreign Keys
        await queryRunner.query(`ALTER TABLE "barbers" ADD CONSTRAINT "FK_barbers_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE`);
        await queryRunner.query(`ALTER TABLE "clients" ADD CONSTRAINT "FK_clients_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_bookings_barber" FOREIGN KEY ("barber_id") REFERENCES "barbers"("id")`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_bookings_client" FOREIGN KEY ("client_id") REFERENCES "clients"("id")`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_bookings_service" FOREIGN KEY ("service_id") REFERENCES "services"("id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "bookings"`);
        await queryRunner.query(`DROP TABLE "services"`);
        await queryRunner.query(`DROP TABLE "clients"`);
        await queryRunner.query(`DROP TABLE "barbers"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "payments_status_enum"`);
        await queryRunner.query(`DROP TYPE "notifications_status_enum"`);
        await queryRunner.query(`DROP TYPE "notifications_type_enum"`);
        await queryRunner.query(`DROP TYPE "loyalty_cards_tier_enum"`);
        await queryRunner.query(`DROP TYPE "queue_entries_status_enum"`);
        await queryRunner.query(`DROP TYPE "bookings_status_enum"`);
        await queryRunner.query(`DROP TYPE "users_role_enum"`);
    }
}