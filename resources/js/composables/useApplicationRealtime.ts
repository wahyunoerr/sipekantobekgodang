import { onMounted, onUnmounted, ref, toValue, watch, type MaybeRefOrGetter } from "vue";
import type { Submission } from "@/Pages/Pengajuan/presentation";

export interface StatusUpdateEvent {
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

export function useApplicationRealtime(applicationSource?: MaybeRefOrGetter<Submission | undefined>) {
    const latestUpdate = ref<StatusUpdateEvent | null>(null);
    const isConnected = ref(false);
    const error = ref<string | null>(null);

    let activeChannelName: string | null = null;
    let activeChannel: {
        listen: (event: string, callback: (payload: StatusUpdateEvent) => void) => typeof activeChannel;
        error: (callback: (err: unknown) => void) => typeof activeChannel;
    } | null = null;

    const handleConnected = () => {
        isConnected.value = true;
        error.value = null;
    };

    const handleDisconnected = () => {
        isConnected.value = false;
    };

    const getPusherConnection = () => window.Echo?.connector?.pusher?.connection;

    const disconnect = () => {
        const connection = getPusherConnection();
        if (connection) {
            connection.unbind?.("connected", handleConnected);
            connection.unbind?.("disconnected", handleDisconnected);
        }

        if (activeChannelName && window.Echo) {
            window.Echo.leave(activeChannelName);
        }

        activeChannelName = null;
        activeChannel = null;
    };

    const connect = (overrideApplication?: Submission) => {
        const targetApplication = overrideApplication ?? toValue(applicationSource);
        if (!targetApplication?.user_id || !window.Echo) {
            return;
        }

        disconnect();

        activeChannelName = `pengajuan.${targetApplication.user_id}`;
        const applicationId = targetApplication.id;

        activeChannel = window.Echo.private(activeChannelName)
            .listen(".pengajuan.status.changed", (event: StatusUpdateEvent) => {
                if (event.pengajuan_id === applicationId) {
                    latestUpdate.value = event;
                    isConnected.value = true;
                    error.value = null;
                }
            })
            .error((err: unknown) => {
                console.error("Reverb connection error:", err);
                error.value = "Koneksi real-time terputus";
                isConnected.value = false;
            });

        const connection = getPusherConnection();
        if (connection) {
            connection.bind?.("connected", handleConnected);
            connection.bind?.("disconnected", handleDisconnected);
        }
    };

    onMounted(() => {
        connect();
    });

    onUnmounted(() => {
        disconnect();
    });

    watch(
        () => {
            const current = toValue(applicationSource);
            return current ? `${current.id}:${current.user_id ?? ""}` : "";
        },
        (nextKey, previousKey) => {
            if (nextKey && nextKey !== previousKey) {
                connect();
            } else if (!nextKey && previousKey) {
                disconnect();
            }
        },
    );

    return {
        latestUpdate,
        isConnected,
        error,
        connect,
        disconnect,
    };
}
