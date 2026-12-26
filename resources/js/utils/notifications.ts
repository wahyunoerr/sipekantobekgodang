import { statusLabels } from "@/Pages/Pengajuan/presentation";

export interface NotificationItem {
    id: number;
    type: string;
    title?: string | null;
    message?: string | null;
    data: Record<string, unknown>;
    read_at: string | null;
    created_at: string;
}

export function getNotificationUrl(notification: NotificationItem): string | null {
    const applicationId = notification.data?.pengajuan_id;
    if (applicationId) {
        return route("pengajuan.show", applicationId as number | string);
    }

    return null;
}

export function getNotificationIconClass(type: string): string {
    switch (type) {
        case "pengajuan_status_changed":
            return "bg-primary-100 text-primary-600";
        case "pengajuan_submitted":
        case "pengajuan_submitted_admin":
            return "bg-emerald-100 text-emerald-600";
        case "pengajuan_data_corrected":
            return "bg-amber-100 text-amber-700";
        case "pengajuan_result_uploaded":
            return "bg-sky-100 text-sky-700";
        default:
            return "bg-neutral-100 text-neutral-600";
    }
}

export function getNotificationTitle(notification: NotificationItem): string {
    if (notification.title) {
        return notification.title;
    }

    const letterTypeName = String(notification.data?.jenis_surat ?? "surat");

    switch (notification.type) {
        case "pengajuan_status_changed": {
            const rawStatus = String(notification.data?.new_status ?? "");
            const statusLabel = statusLabels[rawStatus] ?? rawStatus;
            return `Pengajuan ${letterTypeName} ${statusLabel}`.trim();
        }
        case "pengajuan_submitted":
            return `Pengajuan ${letterTypeName} berhasil dikirim`;
        case "pengajuan_submitted_admin":
            return `Pengajuan baru: ${letterTypeName}`;
        case "pengajuan_data_corrected":
            return `Data pengajuan ${letterTypeName} dikoreksi`;
        case "pengajuan_result_uploaded":
            return `Surat jadi ${letterTypeName} tersedia`;
        default:
            return "Notifikasi baru";
    }
}

export function getNotificationMessage(notification: NotificationItem): string {
    if (notification.message) {
        return notification.message;
    }

    if (notification.type === "pengajuan_status_changed") {
        const adminNote = notification.data?.catatan_admin;
        if (adminNote) {
            return `Catatan: ${String(adminNote)}`;
        }

        const oldStatusRaw = String(notification.data?.old_status ?? "");
        const newStatusRaw = String(notification.data?.new_status ?? "");
        const oldStatusLabel = statusLabels[oldStatusRaw] ?? oldStatusRaw;
        const newStatusLabel = statusLabels[newStatusRaw] ?? newStatusRaw;
        if (oldStatusLabel && newStatusLabel) {
            return `Status berubah dari ${oldStatusLabel} ke ${newStatusLabel}`;
        }
    }

    if (notification.type === "pengajuan_submitted_admin") {
        const applicantName = notification.data?.pemohon ?? notification.data?.user_name;
        if (applicantName) {
            return `Pengajuan dari ${String(applicantName)} menunggu peninjauan admin.`;
        }
        return "Ada pengajuan surat baru yang menunggu peninjauan admin.";
    }

    if (notification.type === "pengajuan_data_corrected") {
        return "Admin telah memperbarui data biodata pada pengajuan surat Anda.";
    }

    if (notification.type === "pengajuan_result_uploaded") {
        return "Dokumen surat jadi (PDF) sudah diunggah dan siap diunduh.";
    }

    if (typeof notification.data?.message === "string" && notification.data.message) {
        return notification.data.message;
    }

    return "Anda memiliki notifikasi baru.";
}

export function formatRelativeDate(dateString: string): string {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) {
        return "";
    }

    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMinutes < 1) return "Baru saja";
    if (diffMinutes < 60) return `${diffMinutes} menit yang lalu`;
    if (diffHours < 24) return `${diffHours} jam yang lalu`;
    if (diffDays < 7) return `${diffDays} hari yang lalu`;

    return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}
