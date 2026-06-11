export const AI_TASK_BOARD_VARIANT = 'ai-task-board';

const DEFAULT_AI_TASK_BOARD_HOSTS = ['ai-team-task-board.vercel.app'];

function normalizeHost(host?: string | null) {
  if (!host) return '';

  return host
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '');
}

function getAiTaskBoardHosts() {
  const configuredHosts = (process.env.PROJECTFLOW_APP_VARIANT_HOSTS || '')
    .split(',')
    .map((value) => normalizeHost(value))
    .filter(Boolean);

  return new Set([...DEFAULT_AI_TASK_BOARD_HOSTS, ...configuredHosts]);
}

export function isAiTaskBoardHost(host?: string | null) {
  const normalizedHost = normalizeHost(host);
  if (!normalizedHost) return false;

  return getAiTaskBoardHosts().has(normalizedHost);
}

export function getAppVariant(host?: string | null) {
  const configuredVariant = process.env.PROJECTFLOW_APP_VARIANT?.trim();
  if (configuredVariant) {
    return configuredVariant;
  }

  if (isAiTaskBoardHost(host)) {
    return AI_TASK_BOARD_VARIANT;
  }

  return '';
}

export function isAiTaskBoardOnlyVariant(host?: string | null) {
  return getAppVariant(host) === AI_TASK_BOARD_VARIANT;
}
