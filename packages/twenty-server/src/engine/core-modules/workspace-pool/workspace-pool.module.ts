import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UpgradeStatusModule } from 'src/engine/core-modules/upgrade/upgrade-status.module';
import { WorkspacePoolService } from 'src/engine/core-modules/workspace-pool/services/workspace-pool.service';
import { WorkspaceEntity } from 'src/engine/core-modules/workspace/workspace.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WorkspaceEntity]), UpgradeStatusModule],
  providers: [WorkspacePoolService],
  exports: [WorkspacePoolService],
})
export class WorkspacePoolModule {}
