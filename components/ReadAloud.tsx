"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LuSquare, LuVolume2 } from "react-icons/lu";

function subscribe() {
  return () => {};
}

function supported() {
  return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

export function ReadAloud({ parts, label }: { parts: { text: string; language: string }[]; label: string }) {
  const canRead = useSyncExternalStore(subscribe, supported, () => false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => () => {
    if (utterance.current) {
      utterance.current = null;
      window.speechSynthesis.cancel();
    }
  }, []);

  function toggle() {
    if (playing) {
      utterance.current = null;
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }

    setError(false);
    setPlaying(true);

    function say(index: number) {
      if (index === parts.length) {
        utterance.current = null;
        setPlaying(false);
        return;
      }
      const current = new SpeechSynthesisUtterance(parts[index].text);
      current.lang = parts[index].language;
      current.rate = 0.88;
      current.onend = () => {
        if (utterance.current === current) say(index + 1);
      };
      current.onerror = () => {
        if (utterance.current !== current) return;
        utterance.current = null;
        setPlaying(false);
        setError(true);
      };
      utterance.current = current;
      window.speechSynthesis.speak(current);
    }

    say(0);
  }

  if (!canRead) return null;

  return (
    <div className="read-aloud">
      <button type="button" className="button button-outline" onClick={toggle}>
        {playing ? <LuSquare aria-hidden="true" /> : <LuVolume2 aria-hidden="true" />}
        {playing ? "Parar leitura" : label}
      </button>
      {error && <p role="status">A leitura em voz alta está indisponível neste navegador.</p>}
    </div>
  );
}
