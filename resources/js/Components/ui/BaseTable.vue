<template>
    <div class="table-container">
        <table class="min-w-full divide-y divide-neutral-200">
            <thead class="bg-neutral-50">
                <tr>
                    <th
                        v-for="column in columns"
                        :key="column.key"
                        :class="[
                            'px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider',
                            column.columnClass,
                        ]"
                    >
                        {{ column.label }}
                    </th>
                </tr>
            </thead>
            <tbody class="bg-white divide-y divide-neutral-200">
                <tr
                    v-if="items.length === 0"
                    class="text-center py-12"
                >
                    <td :colspan="columns.length" class="text-neutral-500 text-sm">
                        No data found
                    </td>
                </tr>
                <tr
                    v-for="(item, index) in items"
                    :key="item.id || index"
                    class="hover:bg-neutral-50 transition-colors group"
                >
                    <template v-for="column in columns" :key="column.key">
                        <td :class="['px-6 py-4 text-sm', column.columnClass]">
                            <component
                                :is="column.component"
                                :item="item"
                                :column="column"
                                :index="index"
                            />
                        </td>
                    </template>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    columns: Array<{
        key: string;
        label: string;
        component?: string;
        columnClass?: string;
    }>;
    items: Array<any>;
}>();
</script>

<style scoped></style>
