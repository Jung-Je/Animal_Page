import { useState } from "react";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function CopyButton({ value, name, label = "번호 복사" }) {
  const [state, setState] = useState("idle");
  const onClick = async () => {
    const ok = await copyText(value);
    setState(ok ? "done" : "fail");
    window.setTimeout(() => setState("idle"), 1800);
  };
  return (
    <button type="button" className="btn btn-quiet" onClick={onClick} aria-label={`${name} 복사`}>
      {state === "done" ? "복사했어요" : state === "fail" ? "복사하지 못했어요" : label}
    </button>
  );
}
