<script setup lang="ts">
import { getAppContext } from '~/services/app-context';
import type { DSpaceClaimedTask, DSpacePoolTask } from '~~/shared/services/dspace-api/types';
import { findUserTasks } from '~~/shared/services/dspace-api/workflow/poolTasks';
import { findUserClaimedTasks, unclaimUserTask } from '~~/shared/services/dspace-api/workflow/claimedTasks';

const appContext = await getAppContext();
const localePath = useLocalePath();
const { t } = useI18n();
const tasks = ref<{
  editingTasks: DSpacePoolTask[],
  poolTasks: DSpacePoolTask[],
  claimedTasks: DSpaceClaimedTask[],
}>({
  editingTasks: [],
  poolTasks: [],
  claimedTasks: [],
});

const unclaimingTaskIds = ref(new Set<number>());

function splitPoolTasksByEditingStatus(allPoolTasks: DSpacePoolTask[]) {
  const regularPoolTasks: DSpacePoolTask[] = [];
  const editingPoolTasks: DSpacePoolTask[] = [];

  allPoolTasks.forEach((task) => {
    const metadata = task._embedded.workflowitem._embedded.item.metadata;
    const isEditingTask = Object.keys(metadata).some((field) =>
      field.endsWith(".identifier.previousitem"),
    );

    if (isEditingTask) {
      editingPoolTasks.push(task);
    } else {
      regularPoolTasks.push(task);
    }
  })

  return { editingPoolTasks, regularPoolTasks };
}

function fetchPoolTasks() {
  return findUserTasks(
    useRequestEvent() ?? null,
    appContext.currentUser!.eperson.id,
  );
}

function fetchClaimedTasks() {
  return findUserClaimedTasks(
    useRequestEvent() ?? null,
    appContext.currentUser!.eperson.id,
  );
}

function getTaskCollection(task: DSpacePoolTask | DSpaceClaimedTask) {
  const collectionId = task._embedded.workflowitem.sections.collection;
  return appContext.collections.find((c) => c.id === collectionId);
}

function setTaskLists(
  poolTasks: DSpacePoolTask[],
  claimedTasks: DSpaceClaimedTask[]
) {
  tasks.value.claimedTasks = claimedTasks;

  const { editingPoolTasks, regularPoolTasks } = splitPoolTasksByEditingStatus(poolTasks);

  tasks.value.poolTasks = regularPoolTasks;
  tasks.value.editingTasks = editingPoolTasks;
}

async function refreshTaskLists() {
  const [poolTasksData, claimedTasksData] = await Promise.all([
    fetchPoolTasks(),
    fetchClaimedTasks(),
  ]);

  setTaskLists(
    poolTasksData._embedded.pooltasks ?? [],
    claimedTasksData?._embedded?.claimedtasks ?? [],
  );
}

async function unclaimTask(task: DSpaceClaimedTask) {
  unclaimingTaskIds.value.add(task.id);

  try {
    await unclaimUserTask(useRequestEvent() ?? null, task.id);
    await refreshTaskLists();
  } finally {
    unclaimingTaskIds.value.delete(task.id);
  }
}

const [DefineTaskTable, ReuseTaskTable] = createReusableTemplate({ inheritAttrs: false });

if (appContext.currentUser === undefined) {
  await navigateTo(localePath('/login'), { replace: true });
} else {
  const { data } = await useAsyncData(() => Promise.all([fetchPoolTasks(), fetchClaimedTasks()]));

  if (data.value !== undefined) {
    const [poolTasksData, claimedTasksData] = data.value;

    setTaskLists(
      poolTasksData._embedded.pooltasks ?? [],
      claimedTasksData._embedded?.claimedtasks ?? [],
    );
  }
}
</script>

<template>
  <DefineTaskTable v-slot="{ taskList }">
    <table class="w-full border-collapse text-left text-sm text-[#333]">
      <tbody>
        <tr class="border-b border-[#ddd]">
          <th class="px-2 py-2 font-bold">{{t('my_dspace_tasks_column_task')}}</th>
          <th class="px-2 py-2 font-bold">{{t('my_dspace_tasks_column_item')}}</th>
          <th class="px-2 py-2 font-bold">{{t('my_dspace_tasks_column_submitted_to')}}</th>
          <th class="px-2 py-2 font-bold">{{t('my_dspace_tasks_column_submitted_by')}}</th>
          <td class="px-2 py-2"></td>
        </tr>

        <tr class="border-b border-[#ddd]" v-for="task in taskList" :key="task.id">
          <td class="px-2 py-2">{{t(`my_dspace_tasks_${task._embedded.step.id}`)}}</td>
          <td class="px-2 py-2">{{task._embedded.workflowitem.sections.traditionalpageone['dc.title']?.[0]?.value}}</td>
          <td class="px-2 py-2">{{getTaskCollection(task)?.name}}</td>
          <td class="px-2 py-2">
            <a
              :href="`mailto:${task._embedded.workflowitem._embedded.submitter.email}`"
              class="text-[#337ab7] hover:text-[#23527c] hover:underline"
            >
              {{task._embedded.workflowitem._embedded.submitter.name}}
            </a>
          </td>
          <td class="px-2 py-2">
            <Button variant="secondary" size="sm" v-if="task.type === 'pooltask'">
              {{t('my_dspace_tasks_perform')}}
            </Button>

            <div class="flex gap-2" v-if="task.type === 'claimedtask'">
              <Button variant="primary" size="sm">{{t('my_dspace_tasks_perform_this')}}</Button>
              <Button
                variant="secondary"
                size="sm"
                :loading="unclaimingTaskIds.has(task.id)"
                @click="unclaimTask(task)"
              >
                {{t('my_dspace_tasks_unclaim')}}
              </Button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </DefineTaskTable>

  <ContentPanel
    v-if="appContext.currentUser !== undefined"
    :title="t('my_dspace_title', { name: appContext.currentUser?.eperson.name })"
  >
    <div class="p-2">
      <div class="flex justify-center items-center gap-2 w-fit mr-auto">
        <Button variant="primary" class="bg-green-500 hover:bg-green-700 border border-green-700" size="sm">
          {{t('my_dspace_start_submission')}}
        </Button>
        <Button variant="primary" class="bg-cyan-500 hover:bg-cyan-700 border border-cyan-700" size="sm">
          {{t('my_dspace_view_accepted_submissions')}}
        </Button>
        <Button variant="primary" class="bg-yellow-500 hover:bg-yellow-700 border border-yellow-700" size="sm">
          {{t('my_dspace_view_items_for_editing')}}
        </Button>
      </div>

      <div v-if="tasks.claimedTasks.length > 0">
        <h2 class="text-[1.5rem] mt-5 mb-2.5">{{t('my_dspace_claimed_tasks_title')}}</h2>
        <p>{{t('my_dspace_claimed_tasks_description')}}</p>
        <ReuseTaskTable :taskList="tasks.claimedTasks" />
      </div>

      <div v-if="tasks.poolTasks.length > 0">
        <h2 class="text-[1.5rem] mt-5 mb-2.5">{{t('my_dspace_tasks_title')}}</h2>
        <p>{{t('my_dspace_tasks_description')}}</p>
        <ReuseTaskTable :taskList="tasks.poolTasks" />
      </div>

      <div v-if="tasks.editingTasks.length > 0">
        <h2 class="text-[1.5rem] mt-5 mb-2.5">{{t('my_dspace_editing_tasks_title')}}</h2>
        <p>{{t('my_dspace_editing_tasks_description')}}</p>
        <ReuseTaskTable :taskList="tasks.editingTasks" />
      </div>
    </div>
  </ContentPanel>
</template>
