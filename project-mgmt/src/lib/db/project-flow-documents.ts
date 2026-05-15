import { createPhase1DbClient } from '@/lib/db/phase1-client';
import { createPhase1Repositories } from '@/lib/db/phase1-repositories';

export type ProjectDesignDocumentReadModel = {
  projectId: string;
  projectName: string;
  rows: Array<{
    id: number;
    taskId: string;
    taskTitle: string;
    item: string;
    size: string;
    materialStructure: string;
    quantity: string;
  }>;
};

export type ProjectProcurementDocumentReadModel = {
  projectId: string;
  projectName: string;
  rows: Array<{
    id: number;
    taskId: string;
    taskTitle: string;
    item: string;
    quantity: string;
  }>;
};

type LatestConfirmedTaskRow = {
  taskId: string;
  taskTitle: string;
  confirmationId: string;
  confirmedAt: string | null;
};

async function listLatestConfirmedTasksByProject(projectId: string, flowType: 'design' | 'procurement') {
  const db = createPhase1DbClient();

  const taskTable = flowType === 'design' ? 'design_tasks' : 'procurement_tasks';

  const result = await db.query<LatestConfirmedTaskRow>(
    `
      select distinct on (tc.task_id)
        tc.task_id as "taskId",
        t.title as "taskTitle",
        tc.id as "confirmationId",
        tc.confirmed_at as "confirmedAt"
      from task_confirmations tc
      inner join ${taskTable} t
        on t.id = tc.task_id
      where tc.flow_type = $2
        and tc.project_id = $1
        and tc.status = 'confirmed'
      order by tc.task_id, tc.confirmation_no desc, tc.confirmed_at desc, tc.created_at desc, tc.id desc
    `,
    [projectId, flowType],
  );

  return result.rows;
}

export async function getProjectDesignDocument(projectId: string): Promise<ProjectDesignDocumentReadModel | null> {
  const repositories = createPhase1Repositories(createPhase1DbClient());
  const project = await repositories.projects.findById(projectId);
  if (!project) return null;

  const confirmedTasks = await listLatestConfirmedTasksByProject(projectId, 'design');

  const rows: ProjectDesignDocumentReadModel['rows'] = [];
  let counter = 1;

  for (const task of confirmedTasks) {
    const snapshots = await repositories.taskConfirmations.listSnapshots(task.confirmationId);
    for (const snapshot of snapshots) {
      const payload = snapshot.payload_json as {
        title?: string;
        size?: string | null;
        material?: string | null;
        structure?: string | null;
        quantity?: string | null;
      };
      rows.push({
        id: counter++,
        taskId: task.taskId,
        taskTitle: task.taskTitle,
        item: payload.title || task.taskTitle,
        size: payload.size ?? '未填寫',
        materialStructure: payload.material ?? '未填寫',
        quantity: payload.quantity ?? '未填寫',
      });
    }
  }

  return {
    projectId,
    projectName: project.name,
    rows,
  };
}

export async function getProjectProcurementDocument(projectId: string): Promise<ProjectProcurementDocumentReadModel | null> {
  const repositories = createPhase1Repositories(createPhase1DbClient());
  const project = await repositories.projects.findById(projectId);
  if (!project) return null;

  const confirmedTasks = await listLatestConfirmedTasksByProject(projectId, 'procurement');

  const rows: ProjectProcurementDocumentReadModel['rows'] = [];
  let counter = 1;

  for (const task of confirmedTasks) {
    const snapshots = await repositories.taskConfirmations.listSnapshots(task.confirmationId);
    for (const snapshot of snapshots) {
      const payload = snapshot.payload_json as {
        title?: string;
        quantity?: string | null;
      };
      rows.push({
        id: counter++,
        taskId: task.taskId,
        taskTitle: task.taskTitle,
        item: payload.title || task.taskTitle,
        quantity: payload.quantity ?? '未填寫',
      });
    }
  }

  return {
    projectId,
    projectName: project.name,
    rows,
  };
}
