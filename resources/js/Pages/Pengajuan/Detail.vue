<script setup lang="ts">
import { Head, Link, router, useForm, usePage } from "@inertiajs/vue3";
import { computed, nextTick, ref, watch } from "vue";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.vue";
import PortalLayout from "@/Layouts/PortalLayout.vue";
import BaseButton from "@/Components/ui/BaseButton.vue";
import BaseModal from "@/Components/ui/BaseModal.vue";
import UploadProgress from "@/Components/ui/UploadProgress.vue";
import { useApplicationRealtime } from "@/composables/useApplicationRealtime";
import { useToast } from "@/composables/useToast";
import ApplicantFields from "./Partials/ApplicantFields.vue";
import ExtraTemplateFields, { type SuratTemplateSchema } from "./Partials/ExtraTemplateFields.vue";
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
    statusLabels,
    statusPresentation,
    type ApplicantData,
    type Submission,
    type SubmissionFile,
} from "./presentation";

interface AuthUser {
    id: number;
    roles?: string[];
}

interface PreviewTarget {
    title: string;
    fileName: string;
    previewUrl: string;
    downloadUrl: string;
    kind: "pdf" | "image" | "other";
}

const MAX_RESULT_PDF_BYTES = 5 * 1024 * 1024;

const page = usePage();
const toast = useToast();

const authUser = computed<AuthUser | null>(() => {
    return (page.props.auth as { user?: AuthUser | null } | undefined)?.user ?? null;
});
interface MissingRequirementItem {
    id: number;
    name: string;
}

interface HistoricalFileItem {
    id: number;
    persyaratan_id: number;
    nama_asli: string;
    mime_type: string;
    persyaratan_name?: string | null;
}

const application = computed(() => page.props.pengajuan as Submission);
const canEditRequestData = computed(() => Boolean(page.props.canEditRequestData));
const canSubmit = computed(() => Boolean(page.props.canSubmit));
const backendMissingRequirements = computed<MissingRequirementItem[]>(() => {
    return (page.props.missingRequirements as MissingRequirementItem[] | undefined) ?? [];
});
const historicalFiles = computed<HistoricalFileItem[]>(() => {
    return (page.props.historicalFiles as HistoricalFileItem[] | undefined) ?? [];
});
const historicalFileIds = computed(() => {
    return new Set(historicalFiles.value.map((file) => file.id));
});
const activeUploadedFiles = computed(() => {
    return (application.value.berkas ?? []).filter((file) => !historicalFileIds.value.has(file.id));
});
const formattedLogs = computed(() => {
    return (application.value.logs ?? []).map((log) => ({
        ...log,
        oldDataText: formatLogData(log.old_data),
        newDataText: formatLogData(log.new_data),
    }));
});

const isAdmin = computed(() => authUser.value?.roles?.includes("admin") ?? false);
const isOwner = computed(() => authUser.value?.id === application.value.user_id);
const layoutComponent = computed(() => (isAdmin.value ? AuthenticatedLayout : PortalLayout));

const canDeleteDraft = computed(() => {
    if (typeof page.props.canDelete === "boolean") {
        return page.props.canDelete;
    }
    return isOwner.value && application.value.status === "draft";
});
const hasResultDocument = computed(() => {
    return Boolean(application.value.hasil_surat_nama || application.value.hasil_surat_uploaded_at);
});
const canUploadResult = computed(() => {
    if (typeof page.props.canUploadResult === "boolean") {
        return page.props.canUploadResult;
    }
    return isAdmin.value && application.value.status === "approved";
});
const isAdminDataCorrection = computed(() => {
    return (
        canEditRequestData.value
        && isAdmin.value
        && ["submitted", "processing", "revision"].includes(application.value.status)
    );
});
const canEditFormSection = computed(() => isAdminDataCorrection.value || canSubmit.value);

const backLinkHref = computed(() => {
    if (isAdmin.value) {
        return route("admin.pengajuan.index");
    }

    return route("pengajuan.riwayat");
});

const backLinkLabel = computed(() => {
    if (isAdmin.value) {
        return "← Antrean pengajuan";
    }

    return "← Riwayat surat";
});

const activeOperation = ref<"save" | "submit" | null>(null);
const activeTab = ref<"detail" | "history">("detail");
const showSubmitConfirm = ref(false);
const showStatusConfirm = ref(false);
const showDeleteDraftConfirm = ref(false);
const isDeletingDraft = ref(false);
const previewTarget = ref<PreviewTarget | null>(null);

const form = useForm({
    data_pemohon: applicantData(application.value.data_pemohon),
    berkas: {} as Record<number, File>,
});

let syncedFormApplicationId = application.value.id;

watch(
    () => [application.value.id, application.value.data_pemohon] as const,
    ([nextApplicationId, nextApplicantData]) => {
        if (nextApplicationId !== syncedFormApplicationId) {
            syncedFormApplicationId = nextApplicationId;
            form.defaults({
                data_pemohon: applicantData(nextApplicantData),
                berkas: {},
            });
            form.reset();
            return;
        }

        if (form.isDirty) {
            return;
        }

        form.defaults({
            data_pemohon: applicantData(nextApplicantData),
            berkas: {},
        });
        form.data_pemohon = applicantData(nextApplicantData);
    },
    { deep: true },
);

const missingBiodataFields = computed(() => {
    return applicantFields
        .filter((field) => !field.optional && !form.data_pemohon[field.key]?.trim())
        .map((field) => field.label);
});

const missingRequirementNames = computed(() => {
    if (backendMissingRequirements.value.length > 0) {
        return backendMissingRequirements.value.map((requirement) => requirement.name);
    }

    const uploadedIds = new Set((application.value.berkas ?? []).map((file) => file.persyaratan_id));
    return (application.value.jenis_surat?.persyaratans ?? [])
        .filter((requirement) => !uploadedIds.has(requirement.id))
        .map((requirement) => requirement.name);
});

const hasUnsavedSelectedFiles = computed(() => Object.keys(form.berkas).length > 0);
const isChecklistComplete = computed(() => {
    return missingBiodataFields.value.length === 0 && missingRequirementNames.value.length === 0;
});

const canManageStatus = computed(() => {
    return isAdmin.value && ["submitted", "processing", "revision"].includes(application.value.status);
});

const getDefaultNextStatus = (status: string): string => {
    if (status === "submitted" || status === "revision") {
        return "processing";
    }
    return "approved";
};

const statusOptions = computed(() => {
    if (application.value.status === "submitted") {
        return [{ value: "processing", label: "Mulai Diproses" }];
    }

    if (application.value.status === "revision") {
        return [
            { value: "processing", label: "Lanjutkan Diproses" },
            { value: "rejected", label: "Ditolak" },
        ];
    }

    return [
        { value: "revision", label: "Perlu Revisi" },
        { value: "approved", label: "Disetujui" },
        { value: "rejected", label: "Ditolak" },
    ];
});

const selectedNextStatus = ref("");
const adminNote = ref("");
const statusErrors = ref<string[]>([]);
const isUpdatingStatus = ref(false);
const hasUnsavedStatusDraft = ref(false);

let previousStatusKey = "";

watch(
    () => [application.value.id, application.value.status, application.value.catatan_admin] as const,
    ([applicationId, currentStatus, currentNote]) => {
        const statusKey = `${applicationId}:${currentStatus}`;
        const statusChanged = statusKey !== previousStatusKey;
        previousStatusKey = statusKey;

        if (!statusChanged && hasUnsavedStatusDraft.value) {
            return;
        }

        selectedNextStatus.value = getDefaultNextStatus(currentStatus);
        adminNote.value = currentStatus === "submitted" ? "" : currentNote ?? "";
        statusErrors.value = [];
        hasUnsavedStatusDraft.value = false;
    },
    { immediate: true },
);

const noteIsRequired = computed(() => {
    return selectedNextStatus.value === "rejected" || selectedNextStatus.value === "revision";
});

const isPermanentDecision = computed(() => {
    return selectedNextStatus.value === "approved" || selectedNextStatus.value === "rejected";
});

const resultForm = useForm({
    hasil_surat: null as File | null,
});
const resultInputRef = ref<HTMLInputElement | null>(null);
const resultClientError = ref("");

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
    router.reload({
        only: [
            "pengajuan",
            "canEditRequestData",
            "canSubmit",
            "canDelete",
            "canUploadResult",
            "missingRequirements",
            "historicalFiles",
        ],
    });
});

const focusErrorField = async (errorKey: string) => {
    activeTab.value = "detail";
    await nextTick();
    document.getElementById(errorInputId(errorKey))?.focus();
};

const saveChanges = () => {
    if (form.processing || !canEditFormSection.value) {
        return;
    }

    activeOperation.value = "save";
    form.transform((data) =>
        isAdminDataCorrection.value ? { data_pemohon: data.data_pemohon } : data,
    );

    const requestOptions = {
        preserveScroll: true,
        onSuccess: () => {
            form.defaults({
                data_pemohon: applicantData(application.value.data_pemohon),
                berkas: {},
            });
            form.reset();
        },
        onError: (errors: Record<string, string>) => focusErrorField(Object.keys(errors)[0] || ""),
        onFinish: () => {
            activeOperation.value = null;
        },
    };

    if (isAdminDataCorrection.value) {
        form.patch(route("admin.pengajuan.data", application.value.id), requestOptions);
    } else {
        form.post(route("pengajuan.update", application.value.id), requestOptions);
    }
};

const requestSubmitToAdmin = () => {
    if (form.processing || !canSubmit.value || hasUnsavedSelectedFiles.value) {
        return;
    }

    showSubmitConfirm.value = true;
};

const confirmSubmitToAdmin = () => {
    if (form.processing || !canSubmit.value || hasUnsavedSelectedFiles.value) {
        return;
    }

    showSubmitConfirm.value = false;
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

const requestStatusUpdate = (overrideStatus?: string) => {
    if (isUpdatingStatus.value || !canManageStatus.value) {
        return;
    }

    if (overrideStatus) {
        selectedNextStatus.value = overrideStatus;
    }

    if (application.value.status === "submitted") {
        adminNote.value = "";
    }

    const trimmedNote = adminNote.value.trim();
    if (noteIsRequired.value && !trimmedNote) {
        statusErrors.value = [
            selectedNextStatus.value === "rejected"
                ? "Catatan alasan penolakan wajib diisi."
                : "Catatan revisi wajib diisi agar warga mengetahui perbaikan yang diperlukan.",
        ];
        return;
    }

    statusErrors.value = [];
    showStatusConfirm.value = true;
};

const confirmStatusUpdate = () => {
    if (isUpdatingStatus.value || !canManageStatus.value) {
        return;
    }

    showStatusConfirm.value = false;
    statusErrors.value = [];
    isUpdatingStatus.value = true;

    router.patch(
        route("admin.pengajuan.status", application.value.id),
        {
            status: selectedNextStatus.value,
            catatan_admin: application.value.status === "submitted" ? null : adminNote.value.trim() || null,
        },
        {
            preserveScroll: true,
            onSuccess: () => {
                hasUnsavedStatusDraft.value = false;
            },
            onError: (errors) => {
                const collected = Object.values(errors)
                    .flat()
                    .filter((message): message is string => Boolean(message));
                statusErrors.value =
                    collected.length > 0 ? collected : ["Gagal memperbarui status pengajuan."];
            },
            onFinish: () => {
                isUpdatingStatus.value = false;
            },
        },
    );
};

const confirmDeleteDraft = () => {
    if (isDeletingDraft.value || !canDeleteDraft.value) {
        return;
    }

    showDeleteDraftConfirm.value = false;
    isDeletingDraft.value = true;

    router.delete(route("pengajuan.destroy", application.value.id), {
        onError: (errors) => {
            const firstError = Object.values(errors)
                .flat()
                .find((message): message is string => Boolean(message));
            toast.error(firstError || "Gagal menghapus draf pengajuan.");
        },
        onFinish: () => {
            isDeletingDraft.value = false;
        },
    });
};

const handleSelectResultFile = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
        resultForm.hasil_surat = null;
        resultClientError.value = "";
        return;
    }

    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (extension !== "pdf" || (file.type && file.type !== "application/pdf")) {
        resultClientError.value = "Surat jadi wajib berupa berkas PDF.";
        resultForm.hasil_surat = null;
        input.value = "";
        return;
    }

    if (file.size > MAX_RESULT_PDF_BYTES) {
        resultClientError.value = "Ukuran berkas PDF melebihi batas maksimal 5 MB.";
        resultForm.hasil_surat = null;
        input.value = "";
        return;
    }

    resultClientError.value = "";
    resultForm.hasil_surat = file;
};

const uploadResultPdf = () => {
    if (!canUploadResult.value || resultForm.processing || !resultForm.hasil_surat) {
        return;
    }

    resultForm.post(route("admin.pengajuan.hasil.store", application.value.id), {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: () => {
            resultForm.reset("hasil_surat");
            resultClientError.value = "";
            if (resultInputRef.value) {
                resultInputRef.value.value = "";
            }
        },
    });
};

const resolveFileKind = (fileName: string, mimeType?: string): "pdf" | "image" | "other" => {
    const lowerMime = (mimeType ?? "").toLowerCase().trim();
    const extension = fileName.split(".").pop()?.toLowerCase() ?? "";

    if (lowerMime) {
        if (lowerMime === "application/pdf" && extension === "pdf") {
            return "pdf";
        }
        if (
            (lowerMime === "image/jpeg" && (extension === "jpg" || extension === "jpeg"))
            || (lowerMime === "image/png" && extension === "png")
        ) {
            return "image";
        }
        return "other";
    }

    if (extension === "pdf") {
        return "pdf";
    }
    if (extension === "jpg" || extension === "jpeg" || extension === "png") {
        return "image";
    }
    return "other";
};

const openAttachmentPreview = (file: SubmissionFile | HistoricalFileItem) => {
    const downloadUrl = route("pengajuan.berkas", [application.value.id, file.id]);
    const previewUrl = `${downloadUrl}${downloadUrl.includes("?") ? "&" : "?"}preview=1`;

    previewTarget.value = {
        title: ("persyaratan_name" in file ? file.persyaratan_name : file.persyaratan?.name) || "Pratinjau Berkas",
        fileName: file.nama_asli,
        previewUrl,
        downloadUrl,
        kind: resolveFileKind(file.nama_asli, file.mime_type),
    };
};

const openResultPreview = () => {
    const downloadUrl = route("pengajuan.hasil.download", application.value.id);
    const previewUrl = `${downloadUrl}${downloadUrl.includes("?") ? "&" : "?"}preview=1`;

    previewTarget.value = {
        title: "Surat Jadi (PDF)",
        fileName: application.value.hasil_surat_nama || "surat-jadi.pdf",
        previewUrl,
        downloadUrl,
        kind: "pdf",
    };
};

const printReceipt = () => {
    if (typeof window !== "undefined") {
        window.print();
    }
};

const handleUpdateField = (key: keyof ApplicantData, value: string) => {
    form.data_pemohon[key] = value;
};

const handleUpdateExtraField = (key: string, value: string) => {
    (form.data_pemohon as Record<string, string>)[key] = value;
};

const templateSchema = computed(() => (page.props.templateSchema as SuratTemplateSchema | null | undefined) ?? null);
const generatedPdfUrl = computed(() => route("pengajuan.document.pdf", application.value.id));
const generatedPdfDownloadUrl = computed(() => `${generatedPdfUrl.value}?download=1`);
const generatedDocxUrl = computed(() => route("pengajuan.document.docx", application.value.id));

const openGeneratedPdfPreview = () => {
    previewTarget.value = {
        title: `Draf Resmi — ${application.value.jenis_surat?.name || "Surat Keterangan"}`,
        fileName: `${(application.value.jenis_surat?.name || "surat-keterangan").toLowerCase().replace(/\s+/g, "-")}.pdf`,
        previewUrl: generatedPdfUrl.value,
        downloadUrl: generatedPdfDownloadUrl.value,
        kind: "pdf",
    };
};

const handleSelectFile = (requirementId: number, file: File) => {
    form.berkas[requirementId] = file;
};

const handleRemoveFile = (requirementId: number) => {
    delete form.berkas[requirementId];
};

const adminNoteBannerClass = computed(() => {
    if (application.value.status === "rejected") {
        return "border-red-200 bg-red-50 text-red-800";
    }
    if (application.value.status === "revision") {
        return "border-orange-200 bg-orange-50 text-orange-900";
    }
    return "border-amber-200 bg-amber-50 text-amber-900";
});
</script>

<template>
    <div>
        <Head title="Detail Pengajuan" />

        <component :is="layoutComponent">
            <template v-if="isAdmin" #header>
                <h1 class="section-title">Detail Pengajuan</h1>
            </template>
            <template v-if="isAdmin" #description>
                <p class="section-subtitle">Tinjau berkas, koreksi data pemohon, dan perbarui status pengajuan.</p>
            </template>

            <div class="mx-auto max-w-5xl">
                <div class="print:hidden mb-5 flex flex-wrap items-center justify-between gap-3">
                    <Link
                        :href="backLinkHref"
                        class="inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                    >
                        {{ backLinkLabel }}
                    </Link>
                    <div class="flex flex-wrap items-center gap-2">
                        <span
                            v-if="isConnected"
                            class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
                        >
                            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                            Pembaruan langsung aktif
                        </span>
                        <BaseButton type="button" variant="outline" size="sm" @click="printReceipt">
                            Cetak Tanda Terima
                        </BaseButton>
                        <Link
                            v-if="application.status === 'rejected' && application.jenis_surat?.id && isOwner"
                            :href="route('pengajuan.create', application.jenis_surat.id)"
                            class="btn-primary btn-sm"
                        >
                            Ajukan Ulang
                        </Link>
                    </div>
                </div>

                <div class="print-receipt rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
                    <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div class="min-w-0">
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
                                Kelurahan Tobekgodang — Tanda Terima Pengajuan
                            </p>
                            <h2 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                                {{ application.jenis_surat?.name || "Pengajuan surat" }}
                            </h2>
                            <p v-if="application.user?.name || application.data_pemohon?.nama" class="mt-1 text-sm text-neutral-600">
                                Pemohon: {{ application.data_pemohon?.nama || application.user?.name }}
                            </p>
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

                    <dl class="mt-6 grid gap-4 border-t border-neutral-100 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                            <dt class="text-xs font-semibold text-neutral-500">Tanggal dibuat</dt>
                            <dd class="mt-1.5 text-sm font-medium text-neutral-900">
                                {{ formatSubmissionDate(application.created_at, true) }}
                            </dd>
                        </div>
                        <div>
                            <dt class="text-xs font-semibold text-neutral-500">Tanggal dikirim</dt>
                            <dd class="mt-1.5 text-sm font-medium text-neutral-900">
                                {{
                                    application.submitted_at
                                        ? formatSubmissionDate(application.submitted_at, true)
                                        : "Belum dikirim"
                                }}
                            </dd>
                        </div>
                        <div v-if="application.nomor_surat">
                            <dt class="text-xs font-semibold text-neutral-500">Nomor Surat</dt>
                            <dd class="mt-1.5 font-mono text-sm font-medium text-neutral-900">
                                {{ application.nomor_surat }}
                            </dd>
                        </div>
                    </dl>
                </div>

                <div
                    v-if="application.catatan_admin"
                    class="mt-5 rounded-lg border p-4"
                    :class="adminNoteBannerClass"
                >
                    <p class="text-sm font-semibold">Catatan admin</p>
                    <p class="mt-1 whitespace-pre-wrap text-sm">
                        {{ application.catatan_admin }}
                    </p>
                </div>

                <section
                    class="mt-6 overflow-hidden rounded-xl border shadow-sm"
                    :class="application.status === 'approved' ? 'border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-white' : 'border-primary-200 bg-gradient-to-br from-primary-50/60 via-white to-white'"
                >
                    <div class="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                        <div class="space-y-1.5">
                            <div class="flex flex-wrap items-center gap-2">
                                <h2 class="text-lg font-semibold text-neutral-950">Surat Resmi (PDF &amp; Word)</h2>
                                <span
                                    v-if="application.status === 'approved'"
                                    class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"
                                >
                                    ✓ Siap Cetak Resmi
                                </span>
                                <span
                                    v-else
                                    class="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800"
                                >
                                    Draf — Belum Disahkan
                                </span>
                            </div>
                            <p class="max-w-2xl text-xs leading-5 text-neutral-600">
                                <template v-if="application.status === 'approved'">
                                    Nomor surat resmi dan blok tanda tangan elektronik sudah terpasang. Pilih <strong>Word (.docx)</strong> bila admin perlu mengedit sebelum tanda tangan / Srikandi.
                                </template>
                                <template v-else>
                                    Pratinjau &amp; unduhan saat ini memakai watermark <strong>Draf — Belum Disahkan</strong>. Format otomatis mengikuti template resmi Kelurahan Tobekgodang.
                                </template>
                            </p>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <BaseButton type="button" variant="secondary" size="sm" @click="openGeneratedPdfPreview">
                                Pratinjau PDF
                            </BaseButton>
                            <a :href="generatedPdfDownloadUrl" class="btn-outline btn-sm whitespace-nowrap">
                                Unduh PDF
                            </a>
                            <a :href="generatedDocxUrl" class="btn-primary btn-sm whitespace-nowrap">
                                Unduh Word (.docx)
                            </a>
                        </div>
                    </div>
                </section>

                <section
                    v-if="hasResultDocument || canUploadResult"
                    class="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 shadow-sm sm:p-6"
                >
                    <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <h2 class="text-lg font-semibold text-neutral-950">Surat Jadi (PDF)</h2>
                            <p class="mt-1 text-sm text-neutral-600">
                                Dokumen resmi hasil pengajuan surat yang telah disetujui.
                            </p>
                        </div>
                        <div v-if="hasResultDocument" class="print:hidden flex shrink-0 flex-wrap gap-2">
                            <BaseButton type="button" size="sm" variant="outline" @click="openResultPreview">
                                Pratinjau PDF
                            </BaseButton>
                            <a
                                :href="route('pengajuan.hasil.download', application.id)"
                                class="btn-primary btn-sm"
                            >
                                Unduh Surat Jadi
                            </a>
                        </div>
                    </div>

                    <div
                        v-if="hasResultDocument"
                        class="mt-4 rounded-lg border border-emerald-200 bg-white p-4 text-sm"
                    >
                        <p class="break-all font-semibold text-neutral-900">
                            {{ application.hasil_surat_nama || "Surat jadi (PDF)" }}
                        </p>
                        <p class="mt-1 text-xs text-neutral-500">
                            Diunggah {{ formatSubmissionDate(application.hasil_surat_uploaded_at, true) }}
                            <span v-if="application.result_uploader?.name">
                                oleh {{ application.result_uploader.name }}
                            </span>
                        </p>
                    </div>
                    <p v-else class="mt-4 text-sm text-neutral-600">
                        Belum ada dokumen surat jadi yang diunggah.
                    </p>

                    <form
                        v-if="canUploadResult"
                        class="print:hidden mt-4 border-t border-emerald-200/80 pt-4"
                        @submit.prevent="uploadResultPdf"
                    >
                        <label for="result-pdf-input" class="label-base">
                            {{ hasResultDocument ? "Ganti Surat Jadi (PDF, maks. 5 MB)" : "Unggah Surat Jadi (PDF, maks. 5 MB)" }}
                        </label>
                        <div class="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <input
                                id="result-pdf-input"
                                ref="resultInputRef"
                                name="hasil_surat"
                                type="file"
                                accept=".pdf,application/pdf"
                                :disabled="resultForm.processing"
                                class="block w-full min-w-0 text-sm text-neutral-700 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-100 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-emerald-800 hover:file:bg-emerald-200"
                                @change="handleSelectResultFile"
                            />
                            <BaseButton
                                type="submit"
                                size="sm"
                                additional-class="shrink-0"
                                :is-loading="resultForm.processing"
                                :disabled="resultForm.processing || !resultForm.hasil_surat"
                            >
                                {{ resultForm.processing ? "Mengunggah..." : hasResultDocument ? "Ganti PDF" : "Unggah PDF" }}
                            </BaseButton>
                        </div>
                        <p v-if="resultClientError || resultForm.errors.hasil_surat" role="alert" class="mt-2 text-sm text-red-600">
                            {{ resultClientError || resultForm.errors.hasil_surat }}
                        </p>
                        <UploadProgress v-if="resultForm.progress" :progress="resultForm.progress.percentage" class="mt-3" />
                    </form>
                </section>

                <div class="print:hidden mt-6 border-b border-neutral-200">
                    <nav class="flex gap-1" role="tablist" aria-label="Tab navigasi detail pengajuan">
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
                    class="print:hidden mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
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

                <div v-show="activeTab === 'detail'" role="tabpanel" aria-labelledby="detail-tab" class="print-force-visible">
                    <section
                        v-if="canManageStatus"
                        class="print:hidden mt-6 rounded-xl border border-primary-200 bg-primary-50/40 p-5 shadow-sm sm:p-6"
                    >
                        <h2 class="text-lg font-semibold text-neutral-950">Keputusan &amp; Proses Admin</h2>
                        <p class="mt-1 text-sm text-neutral-600">
                            {{
                                application.status === "submitted"
                                    ? "Mulai memproses pengajuan ini untuk memeriksa berkas dan menentukan keputusan."
                                    : application.status === "revision"
                                      ? "Lanjutkan proses setelah warga memperbaiki pengajuan, atau tolak dengan catatan alasan wajib."
                                      : "Pilih tindak lanjut. Catatan wajib diisi untuk Perlu Revisi maupun Ditolak."
                            }}
                        </p>

                        <div v-if="application.status === 'submitted'" class="mt-4 space-y-3">
                            <div
                                v-if="statusErrors.length > 0"
                                role="alert"
                                class="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                            >
                                <p class="font-semibold">Status belum dapat diperbarui:</p>
                                <ul class="mt-1 list-disc space-y-0.5 pl-5">
                                    <li v-for="(errorMessage, index) in statusErrors" :key="index">
                                        {{ errorMessage }}
                                    </li>
                                </ul>
                            </div>

                            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                                <BaseButton
                                    type="button"
                                    :is-loading="isUpdatingStatus"
                                    :disabled="isUpdatingStatus"
                                    @click="requestStatusUpdate('processing')"
                                >
                                    {{ isUpdatingStatus ? "Memperbarui status..." : "Mulai Diproses" }}
                                </BaseButton>
                            </div>
                        </div>

                        <form v-else class="mt-4 space-y-4" @submit.prevent="requestStatusUpdate()">
                            <div class="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label for="admin-next-status" class="label-base">Tindakan status</label>
                                    <select
                                        id="admin-next-status"
                                        v-model="selectedNextStatus"
                                        class="input-base"
                                        :disabled="isUpdatingStatus"
                                        @change="hasUnsavedStatusDraft = true"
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
                                    <span v-if="noteIsRequired" aria-hidden="true" class="text-red-500">*</span>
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
                                            ? 'Jelaskan alasan penolakan'
                                            : selectedNextStatus === 'revision'
                                              ? 'Jelaskan biodata atau berkas yang perlu diperbaiki warga'
                                              : 'Tambahkan catatan untuk pemohon bila diperlukan'
                                    "
                                    @input="hasUnsavedStatusDraft = true"
                                />
                            </div>

                            <div
                                v-if="statusErrors.length > 0"
                                role="alert"
                                class="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                            >
                                <p class="font-semibold">Status belum dapat diperbarui:</p>
                                <ul class="mt-1 list-disc space-y-0.5 pl-5">
                                    <li v-for="(errorMessage, index) in statusErrors" :key="index">
                                        {{ errorMessage }}
                                    </li>
                                </ul>
                            </div>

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
                                            : selectedNextStatus === "approved"
                                              ? "Setujui Pengajuan"
                                              : selectedNextStatus === "revision"
                                                ? "Minta Revisi"
                                                : selectedNextStatus === "processing"
                                                  ? "Lanjutkan Diproses"
                                                  : "Tolak Pengajuan"
                                    }}
                                </BaseButton>
                            </div>
                        </form>
                    </section>

                    <section
                        v-if="canEditFormSection"
                        class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"
                    >
                        <h2 class="text-xl font-semibold text-neutral-950">
                            {{
                                isAdminDataCorrection
                                    ? "Periksa biodata pemohon"
                                    : application.status === "revision"
                                      ? "Perbaiki pengajuan"
                                      : "Lengkapi draf pengajuan"
                            }}
                        </h2>
                        <p class="mt-2 text-sm leading-6 text-neutral-600">
                            {{
                                isAdminDataCorrection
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
                            <div v-if="templateSchema && templateSchema.extra_fields.length > 0" class="mt-6 border-t border-neutral-200 pt-6">
                                <h3 class="text-base font-semibold text-neutral-900">
                                    Isian Khusus {{ application.jenis_surat?.name || "Surat" }}
                                </h3>
                                <ExtraTemplateFields
                                    :schema="templateSchema"
                                    :model-value="form.data_pemohon as Record<string, string>"
                                    :errors="form.errors"
                                    :disabled="form.processing"
                                    class="mt-4"
                                    @update-field="handleUpdateExtraField"
                                />
                            </div>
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
                                    @preview-file="openAttachmentPreview"
                                />
                            </section>

                            <div
                                v-if="canSubmit"
                                class="mt-6 rounded-xl border p-4 text-sm"
                                :class="
                                    isChecklistComplete && !hasUnsavedSelectedFiles
                                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                        : 'border-amber-200 bg-amber-50 text-amber-900'
                                "
                            >
                                <p class="font-semibold">Checklist kelengkapan sebelum kirim ke admin</p>
                                <ul class="mt-2 space-y-1 text-xs leading-5">
                                    <li>
                                        {{ missingBiodataFields.length === 0 ? "✓" : "•" }}
                                        Biodata wajib:
                                        {{
                                            missingBiodataFields.length === 0
                                                ? "lengkap"
                                                : `belum diisi (${missingBiodataFields.join(", ")})`
                                        }}
                                    </li>
                                    <li>
                                        {{ missingRequirementNames.length === 0 ? "✓" : "•" }}
                                        Berkas persyaratan:
                                        {{
                                            missingRequirementNames.length === 0
                                                ? "lengkap"
                                                : `belum diunggah (${missingRequirementNames.join(", ")})`
                                        }}
                                    </li>
                                    <li v-if="hasUnsavedSelectedFiles">
                                        • Ada berkas baru yang belum disimpan — klik "Simpan perubahan" terlebih dahulu.
                                    </li>
                                </ul>
                            </div>

                            <UploadProgress
                                v-if="form.progress"
                                :progress="form.progress.percentage"
                                class="mt-5"
                            />
                            <div class="print:hidden mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                                <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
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
                                                : isAdminDataCorrection
                                                  ? "Simpan koreksi"
                                                  : "Simpan perubahan"
                                        }}
                                    </BaseButton>
                                    <BaseButton
                                        v-if="canDeleteDraft"
                                        type="button"
                                        variant="danger"
                                        additional-class="w-full sm:w-auto"
                                        :disabled="form.processing || isDeletingDraft"
                                        @click="showDeleteDraftConfirm = true"
                                    >
                                        Hapus Draf
                                    </BaseButton>
                                </div>
                                <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
                                    <p v-if="form.recentlySuccessful" role="status" class="text-sm text-emerald-800">
                                        Perubahan tersimpan.
                                    </p>
                                    <BaseButton
                                        v-if="canSubmit"
                                        type="button"
                                        additional-class="w-full sm:w-auto"
                                        :disabled="form.processing || hasUnsavedSelectedFiles"
                                        :is-loading="form.processing && activeOperation === 'submit'"
                                        @click="requestSubmitToAdmin"
                                    >
                                        {{
                                            form.processing && activeOperation === "submit"
                                                ? "Mengirim pengajuan..."
                                                : application.status === "revision"
                                                  ? "Kirim Ulang ke Admin"
                                                  : "Kirim ke admin"
                                        }}
                                    </BaseButton>
                                </div>
                            </div>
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
                            v-if="activeUploadedFiles.length"
                            class="mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200"
                        >
                            <li
                                v-for="file in activeUploadedFiles"
                                :key="file.id"
                                class="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div class="min-w-0">
                                    <p class="break-all font-medium text-neutral-900">{{ file.nama_asli }}</p>
                                    <p class="mt-1 text-sm text-neutral-500">
                                        {{ file.persyaratan?.name || file.mime_type }}
                                    </p>
                                </div>
                                <div class="print:hidden flex shrink-0 flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        class="rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                                        @click="openAttachmentPreview(file)"
                                    >
                                        Pratinjau
                                    </button>
                                    <a
                                        :href="route('pengajuan.berkas', [application.id, file.id])"
                                        class="rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                                    >
                                        Unduh berkas
                                    </a>
                                </div>
                            </li>
                        </ul>
                        <p v-else class="mt-3 text-sm text-neutral-500">Belum ada berkas yang diunggah.</p>
                    </section>

                    <section
                        v-if="historicalFiles.length > 0"
                        class="print:hidden mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-5 sm:p-6"
                    >
                        <h2 class="text-base font-semibold text-neutral-900">Arsip Berkas Persyaratan Nonaktif</h2>
                        <p class="mt-1 text-xs text-neutral-500">
                            Berkas yang pernah diunggah pada persyaratan yang sudah tidak aktif untuk jenis surat ini.
                        </p>
                        <ul class="mt-3 divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white">
                            <li
                                v-for="file in historicalFiles"
                                :key="file.id"
                                class="flex min-w-0 flex-col gap-2 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div class="min-w-0">
                                    <p class="break-all text-sm font-medium text-neutral-800">{{ file.nama_asli }}</p>
                                    <p class="mt-0.5 text-xs text-neutral-500">
                                        {{ file.persyaratan_name || file.mime_type }}
                                    </p>
                                </div>
                                <div class="flex shrink-0 items-center gap-3">
                                    <button
                                        type="button"
                                        class="text-xs font-semibold text-primary-700 hover:text-primary-900"
                                        @click="openAttachmentPreview(file)"
                                    >
                                        Pratinjau
                                    </button>
                                    <a
                                        :href="route('pengajuan.berkas', [application.id, file.id])"
                                        class="text-xs font-semibold text-primary-700 hover:text-primary-900"
                                    >
                                        Unduh
                                    </a>
                                </div>
                            </li>
                        </ul>
                    </section>
                </div>

                <div v-show="activeTab === 'history'" role="tabpanel" aria-labelledby="history-tab" class="print:hidden mt-6">
                    <section class="rounded-xl border border-neutral-200 bg-white">
                        <div class="border-b border-neutral-200 px-5 py-4">
                            <h2 class="text-xl font-semibold text-neutral-950">Riwayat Perubahan</h2>
                            <p class="mt-1 text-sm text-neutral-600">
                                Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin.
                            </p>
                        </div>
                        <div v-if="formattedLogs.length" class="divide-y divide-neutral-200 p-5">
                            <div
                                v-for="log in formattedLogs"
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
                                        <time :datetime="log.created_at" class="whitespace-nowrap text-sm text-neutral-500">
                                            {{ formatSubmissionDate(log.created_at, true) }}
                                        </time>
                                    </div>
                                    <div v-if="log.user" class="flex items-center gap-2 text-sm text-neutral-500">
                                        <span class="font-medium text-neutral-700">{{ log.user.name }}</span>
                                    </div>
                                </div>
                                <div v-if="log.oldDataText || log.newDataText" class="mt-3 text-sm">
                                    <div v-if="log.oldDataText" class="mb-2">
                                        <p class="font-medium text-neutral-700">Sebelumnya:</p>
                                        <pre class="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-sans text-xs leading-5 text-neutral-700">{{ log.oldDataText }}</pre>
                                    </div>
                                    <div v-if="log.newDataText">
                                        <p class="font-medium text-neutral-700">Menjadi:</p>
                                        <pre class="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-sans text-xs leading-5 text-neutral-700">{{ log.newDataText }}</pre>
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

            <BaseModal :show="showSubmitConfirm" max-width="md" @close="showSubmitConfirm = false">
                <template #header>
                    <h2 class="text-lg font-semibold text-neutral-900">Kirim pengajuan ke admin?</h2>
                </template>
                <p class="text-sm leading-6 text-neutral-600">
                    Setelah dikirim, data dan berkas akan diperiksa oleh petugas kelurahan dan tidak dapat diubah sampai ada permintaan revisi.
                </p>
                <template #footer>
                    <BaseButton type="button" variant="secondary" @click="showSubmitConfirm = false">
                        Batal
                    </BaseButton>
                    <BaseButton
                        type="button"
                        variant="primary"
                        :is-loading="form.processing && activeOperation === 'submit'"
                        @click="confirmSubmitToAdmin"
                    >
                        Ya, Kirim
                    </BaseButton>
                </template>
            </BaseModal>

            <BaseModal :show="showStatusConfirm" max-width="md" @close="showStatusConfirm = false">
                <template #header>
                    <h2 class="text-lg font-semibold text-neutral-900">
                        Konfirmasi perubahan status: {{ statusLabels[selectedNextStatus] || selectedNextStatus }}
                    </h2>
                </template>
                <div class="space-y-3 text-sm leading-6 text-neutral-600">
                    <p>
                        Status pengajuan <strong>{{ application.jenis_surat?.name }}</strong> akan diubah menjadi
                        <strong>{{ statusLabels[selectedNextStatus] || selectedNextStatus }}</strong>.
                    </p>
                    <p
                        v-if="isPermanentDecision"
                        class="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
                    >
                        Keputusan ini bersifat final dan tidak dapat dikembalikan ke antrean proses.
                    </p>
                    <p v-if="adminNote.trim()" class="rounded-lg bg-neutral-50 p-3 text-xs text-neutral-700">
                        <strong>Catatan:</strong> {{ adminNote.trim() }}
                    </p>
                </div>
                <template #footer>
                    <BaseButton type="button" variant="secondary" @click="showStatusConfirm = false">
                        Batal
                    </BaseButton>
                    <BaseButton
                        type="button"
                        :variant="selectedNextStatus === 'rejected' ? 'danger' : 'primary'"
                        :is-loading="isUpdatingStatus"
                        @click="confirmStatusUpdate"
                    >
                        Ya, Simpan Status
                    </BaseButton>
                </template>
            </BaseModal>

            <BaseModal :show="showDeleteDraftConfirm" max-width="md" @close="showDeleteDraftConfirm = false">
                <template #header>
                    <h2 class="text-lg font-semibold text-neutral-900">Hapus draf pengajuan?</h2>
                </template>
                <p class="text-sm leading-6 text-neutral-600">
                    Draf <strong>{{ application.jenis_surat?.name }}</strong> beserta berkas yang diunggah akan dihapus permanen.
                </p>
                <template #footer>
                    <BaseButton type="button" variant="secondary" @click="showDeleteDraftConfirm = false">
                        Batal
                    </BaseButton>
                    <BaseButton
                        type="button"
                        variant="danger"
                        :is-loading="isDeletingDraft"
                        @click="confirmDeleteDraft"
                    >
                        Ya, Hapus Draf
                    </BaseButton>
                </template>
            </BaseModal>

            <BaseModal
                :show="Boolean(previewTarget)"
                max-width="4xl"
                @close="previewTarget = null"
            >
                <template #header>
                    <div>
                        <h2 class="text-base font-semibold text-neutral-900">{{ previewTarget?.title }}</h2>
                        <p class="mt-0.5 break-all text-xs text-neutral-500">{{ previewTarget?.fileName }}</p>
                    </div>
                </template>

                <div v-if="previewTarget" class="flex min-h-[300px] items-center justify-center rounded-lg bg-neutral-100 p-2">
                    <iframe
                        v-if="previewTarget.kind === 'pdf'"
                        :src="previewTarget.previewUrl"
                        :title="previewTarget.title"
                        class="h-[68vh] w-full rounded bg-white"
                    />
                    <img
                        v-else-if="previewTarget.kind === 'image'"
                        :src="previewTarget.previewUrl"
                        :alt="previewTarget.fileName"
                        class="max-h-[68vh] w-auto rounded object-contain"
                    />
                    <div v-else class="p-8 text-center text-sm text-neutral-600">
                        <p>Pratinjau tidak tersedia untuk format berkas ini.</p>
                    </div>
                </div>

                <template #footer>
                    <BaseButton type="button" variant="secondary" @click="previewTarget = null">
                        Tutup
                    </BaseButton>
                    <a
                        v-if="previewTarget"
                        :href="previewTarget.downloadUrl"
                        class="btn-primary btn-sm"
                    >
                        Unduh Berkas
                    </a>
                </template>
            </BaseModal>
        </component>
    </div>
</template>
