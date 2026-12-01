// X-DIC KO290-MN-27B-6-D3-A-R3-R1
// Browser-only TTS initialization. Preserve existing call signatures.

type NativeTts =
    (typeof import('@capacitor-community/text-to-speech'))['TextToSpeech'];

type NativeTtsBox = { plugin: NativeTts };
let pending: Promise<NativeTtsBox> | undefined;

function loadNativeTts(): Promise<NativeTtsBox> {

    if (typeof window === 'undefined') {
        return Promise.reject(
            new Error('X-DIC native TTS requires a browser')
        );
    }

    if (!pending) {

        pending = import('@capacitor-community/text-to-speech')
            .then(module => ({ plugin: module.TextToSpeech }))
            .catch(error => {
                pending = undefined;
                throw error;
            });
    }

    return pending;
}

export const TextToSpeech = {

    async isLanguageSupported(...args: Parameters<NativeTts['isLanguageSupported']>) {
        const { plugin } = await loadNativeTts();
        return plugin.isLanguageSupported(...args);
    },

    async openInstall(...args: Parameters<NativeTts['openInstall']>) {
        const { plugin } = await loadNativeTts();
        return plugin.openInstall(...args);
    },

    async speak(...args: Parameters<NativeTts['speak']>) {
        const { plugin } = await loadNativeTts();
        return plugin.speak(...args);
    },

    async stop(...args: Parameters<NativeTts['stop']>) {
        const { plugin } = await loadNativeTts();
        return plugin.stop(...args);
    }

} satisfies Pick<NativeTts, 'isLanguageSupported' | 'openInstall' | 'speak' | 'stop'>;
