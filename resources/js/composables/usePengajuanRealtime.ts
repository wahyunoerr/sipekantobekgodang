import { ref, onMounted, onUnmounted, watch } from 'vue';
import type { Submission } from '@/Pages/Pengajuan/presentation';

interface StatusUpdateEvent {
    pengajuan_id: number;
    pengajuan_uuid: string;
    nomor_surat: string | null;
    jenis_surat: string | null;
    old_status: string;
    new_status: string;
    old_status_label: string;
    new_status_label: string;
    catatan_admin: string | null;
    timestamp: string;
}

export function usePengajuanRealtime(pengajuan?: Submission) {
    const latestUpdate = ref<StatusUpdateEvent | null>(null);
    const isConnected = ref(false);
    const error = ref<string | null>(null);

    let channel: any = null;

    const connect = (targetPengajuan?: Submission) => {
        const p = targetPengajuan || pengajuan;
        if (!p || !window.Echo) return;

        // Listen to private channel for this pengajuan's user
        channel = window.Echo.private(`pengajuan.${p.user_id}`)
            .listen('.pengajuan.status.changed', (event: StatusUpdateEvent) => {
                // Only update if this event is for our pengajuan
                if (event.pengajuan_id === p.id) {
                    latestUpdate.value = event;
                    isConnected.value = true;
                    error.value = null;
                }
            })
            .error((err: any) => {
                console.error('Reverb connection error:', err);
                error.value = 'Koneksi real-time terputus';
                isConnected.value = false;
            });

        // Connection status
        window.Echo.connector.pusher.connection.bind('connected', () => {
            isConnected.value = true;
            error.value = null;
        });

        window.Echo.connector.pusher.connection.bind('disconnected', () => {
            isConnected.value = false;
        });
    };

    const disconnect = () => {
        if (channel) {
            window.Echo.leave(`pengajuan.${pengajuan?.user_id}`);
            channel = null;
        }
    };

    onMounted(() => {
        connect();
    });

    onUnmounted(() => {
        disconnect();
    });

    // Reconnect if pengajuan changes
    watch(() => pengajuan?.id, (newId, oldId) => {
        if (newId && newId !== oldId) {
            disconnect();
            connect();
        }
    });

    return {
        latestUpdate,
        isConnected,
        error,
        connect,
        disconnect,
    };
}