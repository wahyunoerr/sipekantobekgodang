export interface ApplicantData {
    nama: string;
    nik: string;
    nokk: string;
    alamat: string;
    jenis_kelamin: string;
    tempat_lahir: string;
    tanggal_lahir: string;
    agama: string;
    pekerjaan: string;
    tujuan_surat: string;
    keterangan: string;
}

interface ApplicantField {
    key: keyof ApplicantData;
    label: string;
    kind?: "textarea" | "select";
    type?: string;
    maxLength?: number;
    inputMode?: "numeric";
    autocomplete?: string;
    pattern?: string;
    fullWidth?: boolean;
    optional?: boolean;
}

export const applicantFields: ApplicantField[] = [
    { key: "nama", label: "Nama lengkap", maxLength: 255, autocomplete: "name" },
    { key: "nik", label: "NIK", maxLength: 16, inputMode: "numeric", pattern: "[0-9]{16}" },
    { key: "nokk", label: "Nomor kartu keluarga", maxLength: 16, inputMode: "numeric", pattern: "[0-9]{16}" },
    { key: "jenis_kelamin", label: "Jenis kelamin", kind: "select" },
    {
        key: "alamat",
        label: "Alamat lengkap",
        kind: "textarea",
        fullWidth: true,
        maxLength: 2000,
        autocomplete: "street-address",
    },
    { key: "tempat_lahir", label: "Tempat lahir", maxLength: 255 },
    { key: "tanggal_lahir", label: "Tanggal lahir", type: "date", autocomplete: "bday" },
    { key: "agama", label: "Agama", maxLength: 100 },
    { key: "pekerjaan", label: "Pekerjaan", maxLength: 255 },
    { key: "tujuan_surat", label: "Tujuan pengajuan surat", kind: "textarea", fullWidth: true, maxLength: 2000 },
    {
        key: "keterangan",
        label: "Keterangan tambahan",
        kind: "textarea",
        fullWidth: true,
        maxLength: 2000,
        optional: true,
    },
];

export const statusPresentation: Record<string, { label: string; classes: string }> = {
    draft: { label: "Draf", classes: "bg-neutral-100 text-neutral-700" },
    submitted: { label: "Dikirim", classes: "bg-blue-50 text-blue-700" },
    processing: { label: "Diproses", classes: "bg-amber-50 text-amber-800" },
    approved: { label: "Disetujui", classes: "bg-emerald-50 text-emerald-800" },
    rejected: { label: "Ditolak", classes: "bg-red-50 text-red-700" },
};

export interface Requirement {
    id: number;
    name: string;
}

export interface SubmissionFile {
    id: number;
    persyaratan_id: number;
    nama_asli: string;
    mime_type?: string;
    persyaratan?: Requirement;
}

export interface LogUser {
    id: number;
    name: string;
}

export interface LogEntry {
    id: number;
    action: string;
    old_data: Record<string, unknown> | null;
    new_data: Record<string, unknown> | null;
    ip?: string | null;
    user_agent?: string | null;
    created_at: string;
    user: LogUser | null;
}

export const logActionLabels: Record<string, string> = {
    created: "Dibuat",
    updated: "Data diperbarui",
    status_changed: "Status diubah",
    file_uploaded: "Berkas diunggah",
    file_replaced: "Berkas diganti",
    file_removed: "Berkas diganti/dihapus",
    submitted: "Dikirim ke admin",
    data_corrected: "Dikoreksi admin",
    deleted: "Dihapus",
};

export const logActionColors: Record<string, string> = {
    created: "bg-emerald-50 text-emerald-700 border-emerald-100",
    updated: "bg-blue-50 text-blue-700 border-blue-100",
    status_changed: "bg-amber-50 text-amber-700 border-amber-100",
    file_uploaded: "bg-indigo-50 text-indigo-700 border-indigo-100",
    file_replaced: "bg-cyan-50 text-cyan-700 border-cyan-100",
    file_removed: "bg-orange-50 text-orange-700 border-orange-100",
    submitted: "bg-primary-50 text-primary-700 border-primary-100",
    data_corrected: "bg-purple-50 text-purple-700 border-purple-100",
    deleted: "bg-red-50 text-red-700 border-red-100",
};

export interface Submission {
    id: number;
    uuid?: string;
    user_id?: number;
    user?: { id: number; name: string; email?: string | null };
    status: string;
    created_at?: string;
    submitted_at?: string | null;
    catatan_admin?: string | null;
    nomor_surat?: string | null;
    jenis_surat?: { id: number; name: string; persyaratans?: Requirement[] };
    data_pemohon?: Partial<ApplicantData>;
    berkas?: SubmissionFile[];
    logs?: LogEntry[];
}

export type Application = Submission;

export function formatSubmissionDate(value?: string | null, withTime = false): string {
    if (!value) return "Belum tersedia";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Belum tersedia";

    return new Intl.DateTimeFormat("id-ID", {
        dateStyle: "medium",
        ...(withTime ? { timeStyle: "short" } : {}),
    }).format(date);
}

export function applicantData(value?: Partial<ApplicantData>): ApplicantData {
    return Object.fromEntries(
        applicantFields.map((field) => [field.key, value?.[field.key] ?? ""]),
    ) as unknown as ApplicantData;
}

export function applicantValue(
    value: Partial<ApplicantData> | undefined,
    key: keyof ApplicantData,
): string {
    const text = value?.[key];
    if (!text) return "Belum diisi";
    if (key === "jenis_kelamin") {
        return text === "L" ? "Laki-laki" : text === "P" ? "Perempuan" : "Belum diisi";
    }
    if (key === "tanggal_lahir") return formatSubmissionDate(`${text}T12:00:00`);
    return text;
}

export function errorInputId(key: string): string {
    if (key.startsWith("data_pemohon.")) return `applicant-${key.slice("data_pemohon.".length)}`;
    if (key.startsWith("berkas.")) return `requirement-${key.slice("berkas.".length)}`;
    return "submission-errors";
}

export function formatLogData(data: Record<string, unknown> | null): string {
    if (!data) return "—";

    const lines: string[] = [];
    for (const [key, value] of Object.entries(data)) {
        if (key === "changed_fields" && Array.isArray(value)) {
            lines.push(`  Kolom berubah: ${value.join(", ")}`);
        } else if (key === "catatan_admin_present") {
            lines.push(`  Catatan admin: ${value ? "Ada" : "Tidak ada"}`);
        } else if (key === "persyaratan_id") {
            lines.push(`  ID Persyaratan: ${value}`);
        } else if (key === "file" || key === "data_pemohon" || key === "catatan_admin") {
            continue;
        } else {
            const label =
                key === "status"
                    ? "Status"
                    : key === "submitted_at"
                      ? "Dikirim pada"
                      : key === "nomor_surat"
                        ? "Nomor surat"
                        : key;
            lines.push(`  ${label}: ${value ?? "—"}`);
        }
    }

    return lines.length > 0 ? lines.join("\n") : "—";
}
