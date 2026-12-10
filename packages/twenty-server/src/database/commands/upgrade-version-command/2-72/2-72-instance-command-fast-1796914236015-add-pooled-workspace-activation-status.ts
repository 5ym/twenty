import { type QueryRunner } from 'typeorm';

import { RegisteredInstanceCommand } from 'src/engine/core-modules/upgrade/decorators/registered-instance-command.decorator';
import { type FastInstanceCommand } from 'src/engine/core-modules/upgrade/interfaces/fast-instance-command.interface';

@RegisteredInstanceCommand('2.72.0', 1796914236015)
export class AddPooledWorkspaceActivationStatusFastInstanceCommand
  implements FastInstanceCommand
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "core"."workspace_activationStatus_enum" ADD VALUE IF NOT EXISTS 'POOLED'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE "core"."workspace" SET "activationStatus" = 'SUSPENDED' WHERE "activationStatus" = 'POOLED'`,
    );
    await queryRunner.query(
      'ALTER TABLE "core"."workspace" DROP CONSTRAINT "onboarded_workspace_requires_default_role"',
    );
    await queryRunner.query(
      'ALTER TABLE "core"."workspace" DROP CONSTRAINT "workspace_requires_database_schema"',
    );
    await queryRunner.query(
      `CREATE TYPE "core"."workspace_activationStatus_enum_old" AS ENUM('ONGOING_CREATION', 'PENDING_CREATION', 'CREATED', 'ACTIVE', 'INACTIVE', 'SUSPENDED')`,
    );
    await queryRunner.query(
      'ALTER TABLE "core"."workspace" ALTER COLUMN "activationStatus" DROP DEFAULT',
    );
    await queryRunner.query(
      'ALTER TABLE "core"."workspace" ALTER COLUMN "activationStatus" TYPE "core"."workspace_activationStatus_enum_old" USING "activationStatus"::"text"::"core"."workspace_activationStatus_enum_old"',
    );
    await queryRunner.query(
      `ALTER TABLE "core"."workspace" ALTER COLUMN "activationStatus" SET DEFAULT 'INACTIVE'`,
    );
    await queryRunner.query(
      'DROP TYPE "core"."workspace_activationStatus_enum"',
    );
    await queryRunner.query(
      'ALTER TYPE "core"."workspace_activationStatus_enum_old" RENAME TO "workspace_activationStatus_enum"',
    );
    await queryRunner.query(
      `ALTER TABLE "core"."workspace" ADD CONSTRAINT "onboarded_workspace_requires_default_role" CHECK ("activationStatus" IN ('PENDING_CREATION', 'ONGOING_CREATION') OR "defaultRoleId" IS NOT NULL)`,
    );
    await queryRunner.query(
      `ALTER TABLE "core"."workspace" ADD CONSTRAINT "workspace_requires_database_schema" CHECK ("activationStatus" IN ('PENDING_CREATION', 'ONGOING_CREATION') OR ("databaseSchema" IS NOT NULL AND "databaseSchema" <> ''))`,
    );
  }
}
