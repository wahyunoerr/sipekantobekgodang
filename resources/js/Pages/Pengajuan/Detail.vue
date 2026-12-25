<script setup lang="ts">
import { Head, Link, router, useForm, usePage } from "@inertiajs/vue3";
import { computed, nextTick, ref, watch } from "vue";
import PortalLayout from "@/Layouts/PortalLayout.vue";
import BaseButton from "@/Components/ui/BaseButton.vue";
import UploadProgress from "@/Components/ui/UploadProgress.vue";
import { useApplicationRealtime } from "@/composables/useApplicationRealtime";
import { useToast } from "@/composables/useToast";
import ApplicantFields from "./Partials/ApplicantFields.vue";
import RequirementUploads from "./Partials/RequirementUploads.vue";
import {
    applicantData,
    applicantFields,
    applicantValue,
    errorInputId,
    formatLogData,
    formatSubmissionDate,
    logActionColors,
    logActionLabels,
    statusPresentation,
    type ApplicantData,
    type Submission,
} from "./presentation";

interface AuthUser {
    id: number;
    roles?: string[];
}

const page = usePage();
const toast = useToast();

const authUser = computed<AuthUser | null>(() => {
    return (page.props.auth as { user?: AuthUser | null } | undefined)?.user ?? null;
});
const application = computed(() => page.props.pengajuan as Submission);
const canEditRequestData = computed(() => Boolean(page.props.canEditRequestData));
const canSubmit = computed(() => Boolean(page.props.canSubmit));

const isAdmin = computed(() => authUser.value?.roles?.includes("admin") ?? false);
const isOwner = computed(() => authUser.value?.id === application.value.user_id);

const backLinkHref = computed(() => {
    if (isAdmin.value && (!isOwner.value || application.value.status !== "draft")) {
        return route("admin.pengajuan.index");
    }

    return route("pengajuan.riwayat");
});

const backLinkLabel = computed(() => {
    if (isAdmin.value && (!isOwner.value || application.value.status !== "draft")) {
        return "← Antrean pengajuan";
    }

    return "← Riwayat surat";
});

const activeOperation = ref<"save" | "submit" | null>(null);
const activeTab = ref<"detail" | "history">("detail");

const form = useForm({
    data_pemohon: applicantData(application.value.data_pemohon),
    berkas: {} as Record<number, File>,
});

watch(
    () => application.value.data_pemohon,
    (nextApplicantData) => {
        form.data_pemohon = applicantData(nextApplicantData);
    },
    { deep: true },
);

const canManageStatus = computed(() => {
    return isAdmin.value && ["submitted", "processing"].includes(application.value.status);
});

const statusOptions = computed(() => {
    if (application.value.status === "submitted") {
        return [{ value: "processing", label: "Mulai Diproses" }];
    }

    return [
        { value: "approved", label: "Setujui" },
        { value: "rejected", label: "Tolak" },
    ];
});

const selectedNextStatus = ref("");
const adminNote = ref("");
const statusError = ref("");
const isUpdatingStatus = ref(false);

watch(
    () => [application.value.id, application.value.status, application.value.catatan_admin] as const,
    ([, currentStatus, currentNote]) => {
        selectedNextStatus.value = currentStatus === "submitted" ? "processing" : "approved";
        adminNote.value = currentNote ?? "";
        statusError.value = "";
    },
    { immediate: true },
);

const { latestUpdate, isConnected } = useApplicationRealtime(application);

watch(latestUpdate, (updateEvent) => {
    if (!updateEvent) {
        return;
    }

    const nextLabel =
        updateEvent.new_status_label ||
        statusPresentation[updateEvent.new_status]?.label ||
        updateEvent.new_status;

    toast.info(`Status pengajuan berubah menjadi ${nextLabel}.`, "Pembaruan Status");
    router.reload({ only: ["pengajuan", "canEditRequestData", "canSubmit"] });
});

const focusErrorField = async (errorKey: string) => {
    activeTab.value = "detail";
    await nextTick();
    document.getElementById(errorInputId(errorKey))?.focus();
};

const saveChanges = () => {
    if (form.processing || (!canEditRequestData.value && !canSubmit.value)) {
        return;
    }

    activeOperation.value = "save";
    form.transform((data) =>
        canEditRequestData.value ? { data_pemohon: data.data_pemohon } : data,
    );

    const requestOptions = {
        preserveScroll: true,
        onSuccess: () => form.reset("berkas"),
        onError: (errors: Record<string, string>) => focusErrorField(Object.keys(errors)[0] || ""),
        onFinish: () => {
            activeOperation.value = null;
        },
    };

    if (canEditRequestData.value) {
        form.patch(route("admin.pengajuan.data", application.value.id), requestOptions);
    } else {
        form.post(route("pengajuan.update", application.value.id), requestOptions);
    }
};

const submitToAdmin = () => {
    if (form.processing || !canSubmit.value || Object.keys(form.berkas).length > 0) {
        return;
    }

    activeOperation.value = "submit";
    form.transform((data) => ({ data_pemohon: data.data_pemohon }));
    form.post(route("pengajuan.submit", application.value.id), {
        preserveScroll: true,
        onError: (errors) => focusErrorField(Object.keys(errors)[0] || ""),
        onFinish: () => {
            activeOperation.value = null;
        },
    });
};

const updateApplicationStatus = () => {
    if (isUpdatingStatus.value || !canManageStatus.value) {
        return;
    }

    if (selectedNextStatus.value === "rejected" && !adminNote.value.trim()) {
        statusError.value = "Catatan alasan penolakan wajib diisi.";
        return;
    }

    statusError.value = "";
    isUpdatingStatus.value = true;

    router.patch(
        route("admin.pengajuan.status", application.value.id),
        {
            status: selectedNextStatus.value,
            catatan_admin: adminNote.value.trim() || null,
        },
        {
            preserveScroll: true,
            onError: (errors) => {
                statusError.value = Object.values(errors)[0] ?? "Gagal memperbarui status pengajuan.";
            },
            onFinish: () => {
                isUpdatingStatus.value = false;
            },
        },
    );
};

const handleUpdateField = (key: keyof ApplicantData, value: string) => {
    form.data_pemohon[key] = value;
};

const handleSelectFile = (requirementId: number, file: File) => {
    form.berkas[requirementId] = file;
};

const handleRemoveFile = (requirementId: number) => {
    delete form.berkas[requirementId];
};
</script>

<template>
    <div>
        <Head title="Detail Pengajuan" />

        <PortalLayout>
            <div class="mx-auto max-w-5xl">
                <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <Link
                        :href="backLinkHref"
                        class="inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                    >
                        {{ backLinkLabel }}
                    </Link>
                    <span
                        v-if="isConnected"
                        class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
                    >
                        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                        Pembaruan langsung aktif
                    </span>
                </div>

                <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div class="min-w-0">
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
                            Detail Pengajuan
                        </p>
                        <h1 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                            {{ application.jenis_surat?.name || "Pengajuan surat" }}
                        </h1>
                    </div>
                    <span
                        class="shrink-0 rounded-full px-4 py-2 text-sm font-semibold"
                        :class="
                            statusPresentation[application.status]?.classes ||
                            'bg-neutral-100 text-neutral-700'
                        "
                    >
                        {{ statusPresentation[application.status]?.label || "Status belum tersedia" }}
                    </span>
                </div>

                <div class="mt-6 border-b border-neutral-200">
                    <nav class="flex gap-1" aria-label="Tab navigasi detail pengajuan">
                        <button
                            id="detail-tab"
                            type="button"
                            :class="[
                                'rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors',
                                activeTab === 'detail'
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700',
                            ]"
                            :aria-selected="activeTab === 'detail'"
                            role="tab"
                            @click="activeTab = 'detail'"
                        >
                            Detail
                        </button>
                        <button
                            id="history-tab"
                            type="button"
                            :class="[
                                'rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors',
                                activeTab === 'history'
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700',
                            ]"
                            :aria-selected="activeTab === 'history'"
                            role="tab"
                            @click="activeTab = 'history'"
                        >
                            Riwayat Perubahan
                            <span
                                v-if="application.logs?.length"
                                class="ml-2 rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600"
                            >
                                {{ application.logs.length }}
                            </span>
                        </button>
                    </nav>
                </div>

                <div
                    v-if="Object.keys(form.errors).length"
                    id="submission-errors"
                    tabindex="-1"
                    role="alert"
                    class="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                    <p class="font-semibold">Periksa kembali pengajuan</p>
                    <ul class="mt-2 space-y-1">
                        <li v-for="(message, errorKey) in form.errors" :key="errorKey">
                            <button
                                type="button"
                                class="rounded text-left underline underline-offset-2"
                                @click="focusErrorField(String(errorKey))"
                            >
                                {{ message }}
                            </button>
                        </li>
                    </ul>
                </div>

                <div v-show="activeTab === 'detail'" role="tabpanel" aria-labelledby="detail-tab">
                    <dl class="mt-6 grid gap-4 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-2 sm:p-6">
                        <div>
                            <dt class="text-xs font-semibold text-neutral-500">Tanggal dibuat</dt>
                            <dd class="mt-2 text-sm font-medium text-neutral-900">
                                {{ formatSubmissionDate(application.created_at, true) }}
                            </dd>
                        </div>
                        <div>
                            <dt class="text-xs font-semibold text-neutral-500">Tanggal dikirim</dt>
                            <dd class="mt-2 text-sm font-medium text-neutral-900">
                                {{
                                    application.submitted_at
                                        ? formatSubmissionDate(application.submitted_at, true)
                                        : "Belum dikirim"
                                }}
                            </dd>
                        </div>
                        <div v-if="application.nomor_surat" class="sm:col-span-2">
                            <dt class="text-xs font-semibold text-neutral-500">Nomor Surat</dt>
                            <dd class="mt-2 font-mono text-sm font-medium text-neutral-900">
                                {{ application.nomor_surat }}
                            </dd>
                        </div>
                    </dl>

                    <div
                        v-if="application.catatan_admin"
                        class="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4"
                    >
                        <p class="text-sm font-semibold text-amber-900">Catatan admin</p>
                        <p class="mt-1 whitespace-pre-wrap text-sm text-amber-800">
                            {{ application.catatan_admin }}
                        </p>
                    </div>

                    <section
                        v-if="canManageStatus"
                        class="mt-6 rounded-xl border border-primary-200 bg-primary-50/40 p-5 shadow-sm sm:p-6"
                    >
                        <h2 class="text-lg font-semibold text-neutral-950">Keputusan &amp; Proses Admin</h2>
                        <p class="mt-1 text-sm text-neutral-600">
                            Perbarui status pengajuan ini. Alasan wajib diisi apabila pengajuan ditolak.
                        </p>

                        <form class="mt-4 space-y-4" @submit.prevent="updateApplicationStatus">
                            <div class="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label for="admin-next-status" class="label-base">Tindakan status</label>
                                    <select
                                        id="admin-next-status"
                                        v-model="selectedNextStatus"
                                        class="input-base"
                                        :disabled="isUpdatingStatus"
                                    >
                                        <option
                                            v-for="option in statusOptions"
                                            :key="option.value"
                                            :value="option.value"
                                        >
                                            {{ option.label }}
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label for="admin-status-note" class="label-base">
                                    Catatan admin
                                    <span
                                        v-if="selectedNextStatus === 'rejected'"
                                        aria-hidden="true"
                                        class="text-red-500"
                                    >
                                        *
                                    </span>
                                    <span v-else class="font-normal text-neutral-500">(opsional)</span>
                                </label>
                                <textarea
                                    id="admin-status-note"
                                    v-model="adminNote"
                                    rows="3"
                                    class="input-base"
                                    :disabled="isUpdatingStatus"
                                    :placeholder="
                                        selectedNextStatus === 'rejected'
                                            ? 'Jelaskan alasan penolakan agar warga dapat memperbaikinya'
                                            : 'Tambahkan catatan untuk pemohon bila diperlukan'
                                    "
                                />
                            </div>

                            <p v-if="statusError" role="alert" class="text-sm font-medium text-red-600">
                                {{ statusError }}
                            </p>

                            <div class="flex justify-end">
                                <BaseButton
                                    type="submit"
                                    :variant="selectedNextStatus === 'rejected' ? 'danger' : 'primary'"
                                    :is-loading="isUpdatingStatus"
                                    :disabled="isUpdatingStatus"
                                >
                                    {{
                                        isUpdatingStatus
                                            ? "Memperbarui status..."
                                            : selectedNextStatus === "processing"
                                              ? "Mulai Diproses"
                                              : selectedNextStatus === "approved"
                                                ? "Setujui Pengajuan"
                                                : "Tolak Pengajuan"
                                    }}
                                </BaseButton>
                            </div>
                        </form>
                    </section>

                    <section
                        v-if="canEditRequestData || canSubmit"
                        class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"
                    >
                        <h2 class="text-xl font-semibold text-neutral-950">
                            {{ canEditRequestData ? "Periksa biodata pemohon" : "Lengkapi draf pengajuan" }}
                        </h2>
                        <p class="mt-2 text-sm leading-6 text-neutral-600">
                            {{
                                canEditRequestData
                                    ? "Koreksi data yang akan digunakan untuk membuat surat."
                                    : "Simpan perubahan biodata dan berkas sebelum mengirim pengajuan ke admin."
                            }}
                        </p>
                        <form
                            novalidate
                            :aria-busy="form.processing"
                            class="mt-6"
                            @submit.prevent="saveChanges"
                        >
                            <ApplicantFields
                                :model-value="form.data_pemohon"
                                :errors="form.errors"
                                :disabled="form.processing"
                                @update-field="handleUpdateField"
                            />
                            <section v-if="canSubmit" class="mt-4 border-t border-neutral-200 pt-6">
                                <h3 class="text-base font-semibold text-neutral-900">Berkas persyaratan</h3>
                                <RequirementUploads
                                    :model-value="form.berkas"
                                    :requirements="application.jenis_surat?.persyaratans || []"
                                    :uploaded="application.berkas || []"
                                    :pengajuan-id="application.id"
                                    :errors="form.errors"
                                    :disabled="form.processing"
                                    class="mt-4"
                                    @select-file="handleSelectFile"
                                    @remove-file="handleRemoveFile"
                                />
                            </section>
                            <UploadProgress
                                v-if="form.progress"
                                :progress="form.progress.percentage"
                                class="mt-5"
                            />
                            <div class="mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                                <BaseButton
                                    type="submit"
                                    variant="secondary"
                                    additional-class="w-full sm:w-auto"
                                    :disabled="form.processing"
                                    :is-loading="form.processing && activeOperation === 'save'"
                                >
                                    {{
                                        form.processing && activeOperation === "save"
                                            ? "Menyimpan perubahan..."
                                            : canEditRequestData
                                              ? "Simpan koreksi"
                                              : "Simpan perubahan"
                                    }}
                                </BaseButton>
                                <p v-if="form.recentlySuccessful" role="status" class="text-sm text-emerald-800">
                                    Perubahan tersimpan.
                                </p>
                                <BaseButton
                                    v-if="canSubmit"
                                    type="button"
                                    additional-class="w-full sm:w-auto"
                                    :disabled="form.processing || Object.keys(form.berkas).length > 0"
                                    :is-loading="form.processing && activeOperation === 'submit'"
                                    @click="submitToAdmin"
                                >
                                    {{
                                        form.processing && activeOperation === "submit"
                                            ? "Mengirim pengajuan..."
                                            : "Kirim ke admin"
                                    }}
                                </BaseButton>
                            </div>
                            <p
                                v-if="canSubmit && Object.keys(form.berkas).length > 0"
                                class="mt-3 text-sm leading-6 text-amber-800"
                            >
                                Simpan berkas yang baru dipilih sebelum mengirim pengajuan.
                            </p>
                        </form>
                    </section>

                    <section v-else class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8">
                        <h2 class="text-xl font-semibold text-neutral-950">Biodata pemohon</h2>
                        <dl class="mt-5 grid gap-4 sm:grid-cols-2">
                            <div
                                v-for="field in applicantFields"
                                :key="field.key"
                                class="min-w-0 rounded-lg bg-neutral-50 p-4"
                                :class="{ 'sm:col-span-2': field.fullWidth }"
                            >
                                <dt class="text-xs font-semibold text-neutral-500">{{ field.label }}</dt>
                                <dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900">
                                    {{ applicantValue(application.data_pemohon, field.key) }}
                                </dd>
                            </div>
                        </dl>
                    </section>

                    <section v-if="!canSubmit" class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8">
                        <h2 class="text-xl font-semibold text-neutral-950">Berkas persyaratan</h2>
                        <ul
                            v-if="application.berkas?.length"
                            class="mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200"
                        >
                            <li
                                v-for="file in application.berkas"
                                :key="file.id"
                                class="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div class="min-w-0">
                                    <p class="break-all font-medium text-neutral-900">{{ file.nama_asli }}</p>
                                    <p class="mt-1 text-sm text-neutral-500">
                                        {{ file.persyaratan?.name || file.mime_type }}
                                    </p>
                                </div>
                                <a
                                    :href="route('pengajuan.berkas', [application.id, file.id])"
                                    class="shrink-0 rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                                >
                                    Unduh berkas
                                </a>
                            </li>
                        </ul>
                        <p v-else class="mt-3 text-sm text-neutral-500">Belum ada berkas yang diunggah.</p>
                    </section>
                </div>

                <div v-show="activeTab === 'history'" role="tabpanel" aria-labelledby="history-tab" class="mt-6">
                    <section class="rounded-xl border border-neutral-200 bg-white">
                        <div class="border-b border-neutral-200 px-5 py-4">
                            <h2 class="text-xl font-semibold text-neutral-950">Riwayat Perubahan</h2>
                            <p class="mt-1 text-sm text-neutral-600">
                                Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin.
                            </p>
                        </div>
                        <div v-if="application.logs?.length" class="divide-y divide-neutral-200 p-5">
                            <div
                                v-for="log in application.logs"
                                :key="log.id"
                                class="py-4 first:pt-0 last:pb-0"
                            >
                                <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                    <div class="flex items-center gap-3">
                                        <span
                                            class="shrink-0 rounded-full border px-3 py-1 text-xs font-semibold"
                                            :class="
                                                logActionColors[log.action] ||
                                                'border-neutral-200 bg-neutral-100 text-neutral-700'
                                            "
                                        >
                                            {{ logActionLabels[log.action] || log.action }}
                                        </span>
                                        <time class="whitespace-nowrap text-sm text-neutral-500">
                                            {{ formatSubmissionDate(log.created_at, true) }}
                                        </time>
                                    </div>
                                    <div v-if="log.user" class="flex items-center gap-2 text-sm text-neutral-500">
                                        <span class="font-medium text-neutral-700">{{ log.user.name }}</span>
                                    </div>
                                </div>
                                <div v-if="log.old_data || log.new_data" class="mt-3 text-sm">
                                    <div v-if="log.old_data" class="mb-2">
                                        <p class="font-medium text-neutral-700">Sebelumnya:</p>
                                        <pre class="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-mono text-xs text-neutral-600">{{ formatLogData(log.old_data) }}</pre>
                                    </div>
                                    <div v-if="log.new_data">
                                        <p class="font-medium text-neutral-700">Menjadi:</p>
                                        <pre class="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-mono text-xs text-neutral-600">{{ formatLogData(log.new_data) }}</pre>
                                    </div>
                                </div>
                                <div v-else class="mt-3 text-sm text-neutral-500">Tidak ada detail perubahan.</div>
                            </div>
                        </div>
                        <div v-else class="px-5 py-12 text-center">
                            <p class="text-neutral-500">Belum ada riwayat perubahan untuk pengajuan ini.</p>
                        </div>
                    </section>
                </div>
            </div>
        </PortalLayout>
    </div>
</template>
