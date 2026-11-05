"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getProjectRouteId, type Project } from "@/components/project-data";
import { WorkspaceEmptyState, WorkspaceStatusNotice, workspacePrimaryButtonClass } from "@/components/workspace-ui";
import { isUuidLike } from "@/lib/db/project-flow-toggle";

const parseEventDate = (value: string) => new Date(value).getTime();
const PROJECTS_PER_PAGE = 10;

export function ProjectsPageClient({ initialProjects }: { initialProjects: Project[] }) {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [dateSortOrder, setDateSortOrder] = useState<"asc" | "desc">("desc");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null);
  const [pendingDeleteProject, setPendingDeleteProject] = useState<Project | null>(null);
  const [deleteConfirmName, setDeleteConfirmName] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const deleteDialogRef = useRef<HTMLDialogElement>(null);
  const deleteNameInputRef = useRef<HTMLInputElement>(null);
  const deleteTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!pendingDeleteProject) return;
    const dialog = deleteDialogRef.current;
    dialog?.showModal();
    deleteNameInputRef.current?.focus();
    return () => {
      dialog?.close();
      deleteTriggerRef.current?.focus({ preventScroll: true });
    };
  }, [pendingDeleteProject]);

  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  const visibleProjects = useMemo(() => {
    const keyword = searchKeyword.trim().toLowerCase();

    const filteredProjects = projects.filter((project) => {
      const matchesKeyword =
        !keyword || [project.name, project.client, project.location, project.code, project.owner]
          .map((value) => String(value ?? '').toLowerCase())
          .some((value) => value.includes(keyword));
      return matchesKeyword;
    });

    return [...filteredProjects].sort((a, b) => {
      const dateDiff = parseEventDate(a.eventDate) - parseEventDate(b.eventDate);
      return dateSortOrder === "asc" ? dateDiff : -dateDiff;
    });
  }, [dateSortOrder, projects, searchKeyword]);

  const totalPages = Math.max(1, Math.ceil(visibleProjects.length / PROJECTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pagedProjects = visibleProjects.slice((currentPage - 1) * PROJECTS_PER_PAGE, currentPage * PROJECTS_PER_PAGE);

  async function confirmDeleteProject() {
    if (!pendingDeleteProject || deletingProjectId || deleteConfirmName.trim() !== pendingDeleteProject.name) return;

    setDeletingProjectId(pendingDeleteProject.id);
    setDeleteError("");

    try {
      const response = await fetch(`/api/projects/${pendingDeleteProject.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          confirmProjectName: deleteConfirmName,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        setDeleteError(result.error || "刪除專案失敗");
        return;
      }

      const deletedProjectId = pendingDeleteProject.id;
      setProjects((current) => current.filter((project) => project.id !== deletedProjectId));
      setPendingDeleteProject(null);
      setDeleteConfirmName("");
      router.push(`/projects?deleted=${encodeURIComponent(deletedProjectId)}`);
      router.refresh();
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "刪除專案失敗");
    } finally {
      setDeletingProjectId(null);
    }
  }

  const isDeleteNameMatched = pendingDeleteProject ? deleteConfirmName.trim() === pendingDeleteProject.name : false;

  return (
    <>
      <header className="p-1">
        <div className="flex flex-col gap-5 2xl:flex-row 2xl:items-center 2xl:justify-between">
          <div className="min-w-0">
            <div className="flex min-h-11 flex-wrap items-center gap-3">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-50">專案列表</h2>
              <p className="text-sm leading-none text-slate-400">
                目前顯示 <span className="font-semibold text-slate-100">{visibleProjects.length}</span> / {projects.length} 個專案
              </p>
              <p className="text-sm leading-none text-slate-400">
                第 <span className="font-semibold text-slate-100">{currentPage}</span> / {totalPages} 頁
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center 2xl:w-auto">
            <input
              value={searchKeyword}
              onChange={(event) => {
                setSearchKeyword(event.target.value);
                setPage(1);
              }}
              placeholder="搜尋專案 / 客戶 / 地點"
              className="pf-input h-11 w-full min-w-0 sm:w-80 xl:w-72"
            />
            <Link href="/projects/new" className={workspacePrimaryButtonClass}>
              + 新增專案
            </Link>
          </div>
        </div>
      </header>

      <section className="p-1">

        {visibleProjects.length ? (
          <div className="pf-table-shell rounded-[28px]">
            <table className="pf-table min-w-[1100px] xl:min-w-full table-fixed">
              <colgroup>
                <col className="w-[20%]" />
                <col className="w-[14%]" />
                <col />
                <col className="w-[16%]" />
                <col className="w-[10%]" />
                <col className="w-[10%]" />
                <col className="w-[72px]" />
                <col className="w-[120px]" />
              </colgroup>
              <thead>
                <tr>
                  <th className="px-4 py-3 font-medium">專案名稱</th>
                  <th className="px-4 py-3 font-medium">客戶</th>
                  <th className="px-4 py-3 font-medium">
                    <button
                      type="button"
                      onClick={() => setDateSortOrder((current) => (current === "asc" ? "desc" : "asc"))}
                      className={`inline-flex min-w-[116px] items-center justify-between gap-2 rounded-full px-2 py-1 text-left whitespace-nowrap transition ${
                        dateSortOrder === "asc" || dateSortOrder === "desc"
                          ? "bg-white/10 text-slate-100 shadow-sm"
                          : "text-slate-400"
                      } hover:bg-white/12 hover:text-white`}
                    >
                      <span className="whitespace-nowrap">活動日期</span>
                      <span className={`shrink-0 text-xs whitespace-nowrap ${dateSortOrder === "asc" || dateSortOrder === "desc" ? "text-slate-200" : "text-slate-400"}`}>
                        {dateSortOrder === "asc" ? "↑ 最舊" : "↓ 最新"}
                      </span>
                    </button>
                  </th>
                  <th className="px-4 py-3 font-medium">地點</th>
                  <th className="px-4 py-3 font-medium">預算</th>
                  <th className="px-4 py-3 font-medium">成本</th>
                  <th className="px-4 py-3 font-medium">負責人</th>
                  <th className="px-4 py-3 font-medium text-center">操作</th>
                </tr>
              </thead>
              <tbody className="bg-transparent">
                {pagedProjects.map((project) => {
                  const isDbProject = isUuidLike(project.id);
                  const isDeleting = deletingProjectId === project.id;

                  return (
                    <tr key={project.id} className="align-middle">
                      <td className="px-4 py-4 align-middle">
                        <Link href={`/projects/${getProjectRouteId(project)}`} className="block truncate font-medium text-slate-100 underline-offset-4 hover:underline" title={project.name}>
                          {project.name}
                        </Link>
                      </td>
                      <td className="px-4 py-4 align-middle text-slate-300"><span className="block truncate" title={project.client}>{project.client}</span></td>
                      <td className="whitespace-nowrap px-4 py-4 align-middle text-slate-300">{project.eventDate}</td>
                      <td className="px-4 py-4 align-middle text-slate-300"><span className="block truncate" title={project.location}>{project.location}</span></td>
                      <td className="whitespace-nowrap px-4 py-4 align-middle text-slate-300">{project.budget}</td>
                      <td className="whitespace-nowrap px-4 py-4 align-middle text-slate-300">{project.cost}</td>
                      <td className="px-4 py-4 align-middle text-slate-300"><span className="block truncate" title={project.owner}>{project.owner}</span></td>
                      <td className="px-4 py-4 align-middle text-center">
                        {isDbProject ? (
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={(event) => {
                              deleteTriggerRef.current = event.currentTarget;
                              setDeleteError("");
                              setDeleteConfirmName("");
                              setPendingDeleteProject(project);
                            }}
                            className="pf-btn-danger px-3 py-2 text-xs whitespace-nowrap"
                          >
                            {isDeleting ? "刪除中..." : "刪除"}
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">僅 DB 專案可刪除</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <WorkspaceEmptyState
            title={searchKeyword.trim() ? "找不到符合條件的專案" : "目前尚無專案"}
            description={searchKeyword.trim() ? "請調整搜尋條件後再查看。" : "建立新專案後，這裡會顯示可進入的專案。"}
            actions={
              searchKeyword.trim() ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchKeyword("");
                    setPage(1);
                  }}
                  className={workspacePrimaryButtonClass}
                >
                  清除搜尋
                </button>
              ) : (
                <Link href="/projects/new" className={workspacePrimaryButtonClass}>
                  建立新專案
                </Link>
              )
            }
          />
        )}

        {visibleProjects.length ? (
          <div className="mt-6 flex items-center justify-between gap-3">
            <p className="text-sm text-slate-400">第 {currentPage} / {totalPages} 頁</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={currentPage === 1}
                className="pf-btn-secondary px-4 py-2 disabled:opacity-50"
              >
                上一頁
              </button>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                disabled={currentPage === totalPages}
                className="pf-btn-secondary px-4 py-2 disabled:opacity-50"
              >
                下一頁
              </button>
            </div>
          </div>
        ) : null}
      </section>

      {pendingDeleteProject ? (
        <dialog
          ref={deleteDialogRef}
          aria-labelledby="project-delete-title"
          aria-describedby="project-delete-description"
          onCancel={(event) => {
            event.preventDefault();
            if (deletingProjectId) return;
            setPendingDeleteProject(null);
            setDeleteConfirmName("");
            setDeleteError("");
          }}
          className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-[32px] border border-rose-400/20 bg-slate-950 p-6 text-slate-100 shadow-[0_30px_70px_-36px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 id="project-delete-title" className="text-xl font-semibold text-slate-100">確認刪除專案</h3>
              <p className="mt-1 text-sm text-slate-300">
                你即將刪除 <span className="font-semibold text-slate-100">{pendingDeleteProject.name}</span>。
              </p>
              <p id="project-delete-description" className="mt-2 text-sm text-rose-200">此動作不可回復，請手動輸入專案名稱後再刪除。</p>
            </div>
            <button
              type="button"
              disabled={Boolean(deletingProjectId)}
              onClick={() => {
                setPendingDeleteProject(null);
                setDeleteConfirmName("");
                setDeleteError("");
              }}
              className="pf-btn-secondary px-4 py-2.5"
            >
              取消
            </button>
          </div>

          <div className="pf-panel-soft mt-5">
            <label htmlFor="project-delete-name" className="text-sm font-medium text-slate-200">請輸入專案名稱確認刪除</label>
            <p className="mt-1 text-xs text-slate-400">必須完整輸入：{pendingDeleteProject.name}</p>
            <input
              id="project-delete-name"
              ref={deleteNameInputRef}
              value={deleteConfirmName}
              onChange={(event) => setDeleteConfirmName(event.target.value)}
              placeholder="輸入專案名稱"
              className="pf-input mt-3 h-11 w-full focus:border-rose-300/30"
            />
            {!isDeleteNameMatched && deleteConfirmName ? <p className="mt-2 text-xs text-rose-200">名稱不一致，無法刪除。</p> : null}
          </div>

          {deleteError ? (
            <div className="mt-4" data-testid="project-delete-inline-error">
              <WorkspaceStatusNotice tone="error">{deleteError}</WorkspaceStatusNotice>
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={confirmDeleteProject}
              disabled={deletingProjectId === pendingDeleteProject.id || !isDeleteNameMatched}
              className="pf-btn-danger px-5 py-3 disabled:opacity-50"
            >
              {deletingProjectId === pendingDeleteProject.id ? "刪除中..." : "確認刪除專案"}
            </button>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
