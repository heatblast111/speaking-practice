"use client";
import { useEffect, useRef, useState } from "react";

type Props = {
  onRecorded?: (blob: Blob) => void;
};

export default function Recorder({ onRecorded }: Props) {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const start = async () => {
    setErr(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream, { mimeType: "audio/webm" });
      chunksRef.current = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        onRecorded?.(blob);
        // stop tracks
        stream.getTracks().forEach(t => t.stop());
      };
      mediaRecorderRef.current = mr;
      mr.start();
      setRecording(true);
      setElapsed(0);
      timerRef.current = window.setInterval(() => setElapsed(prev => prev + 1), 1000);
    } catch (e: any) {
      setErr(e?.message || "Microphone permission denied or unavailable.");
    }
  };

  const stop = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        {!recording && (
          <button className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm border border-black bg-black text-white hover:bg-gray-800 transition" onClick={start} aria-label="Start recording">
            Start Recording
          </button>
        )}
        {recording && (
          <button className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm border border-gray-200 hover:bg-gray-50 transition" onClick={stop} aria-label="Stop recording">
            Stop
          </button>
        )}
        <div className="text-sm text-gray-600">{recording ? "Recording…" : "Idle"}</div>
        <div className="text-sm tabular-nums ml-auto">{elapsed}s</div>
      </div>
      {err && <p className="text-sm text-red-600">{err}</p>}
      {audioURL && (
        <div className="mt-2">
          <audio controls src={audioURL} className="w-full" />
        </div>
      )}
    </div>
  );
}
