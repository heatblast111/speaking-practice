export type Accent = "us" | "uk";

let cachedVoices: SpeechSynthesisVoice[] | null = null;

function getVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    if (voices && voices.length) {
      resolve(voices);
      return;
    }
    const onVoices = () => {
      const v = synth.getVoices();
      synth.removeEventListener("voiceschanged", onVoices as any);
      resolve(v);
    };
    synth.addEventListener("voiceschanged", onVoices as any);
    // Fallback timeout
    setTimeout(() => resolve(synth.getVoices()), 500);
  });
}

export async function speak(text: string, accent: Accent, rate = 1) {
  const synth = window.speechSynthesis;
  if (synth.speaking) synth.cancel();

  if (!cachedVoices) {
    cachedVoices = await getVoices();
  }
  const target = accent === "us" ? "en-US" : "en-GB";
  const voice = cachedVoices!.find(v => v.lang === target) 
    || cachedVoices!.find(v => v.lang?.startsWith(target))
    || cachedVoices![0];

  const utter = new SpeechSynthesisUtterance(text);
  if (voice) utter.voice = voice;
  utter.rate = rate;
  synth.speak(utter);
}
