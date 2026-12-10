import { PostgresAdvisoryLockService } from 'src/database/typeorm/postgres-advisory-lock.service';
import { Process } from 'src/engine/core-modules/message-queue/decorators/process.decorator';
import { Processor } from 'src/engine/core-modules/message-queue/decorators/processor.decorator';
import { MessageQueue } from 'src/engine/core-modules/message-queue/message-queue.constants';
import { TwentyConfigService } from 'src/engine/core-modules/twenty-config/twenty-config.service';
import { WorkspacePoolService } from 'src/engine/core-modules/workspace-pool/services/workspace-pool.service';
import { WorkspaceService } from 'src/engine/core-modules/workspace/services/workspace.service';

@Processor(MessageQueue.workspaceQueue)
export class RefillWorkspacePoolJob {
  constructor(
    private readonly workspacePoolService: WorkspacePoolService,
    private readonly workspaceService: WorkspaceService,
    private readonly postgresAdvisoryLockService: PostgresAdvisoryLockService,
    private readonly twentyConfigService: TwentyConfigService,
  ) {}

  @Process(RefillWorkspacePoolJob.name)
  async handle(): Promise<void> {
    await this.postgresAdvisoryLockService.tryWithLock(
      RefillWorkspacePoolJob.name,
      async () => {
        const failedUpgradeWorkspaceIds =
          await this.workspacePoolService.findFailedUpgradePooledWorkspaceIds();

        for (const workspaceId of failedUpgradeWorkspaceIds) {
          await this.workspaceService.deleteWorkspace(workspaceId);
        }

        const poolSize = this.twentyConfigService.get('WORKSPACE_POOL_SIZE');
        const pooledWorkspaceCount =
          await this.workspacePoolService.countPooledWorkspaces();

        for (let count = pooledWorkspaceCount; count < poolSize; count++) {
          await this.workspaceService.buildPooledWorkspace();
        }
      },
    );
  }
}
