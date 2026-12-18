import { useState } from "react";

// 보안 연결이 아니거나 권한이 막힌 환경에서는 예전 방식으로 한 번 더 시도한다.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
    document.body.appendChild(box);
    box.select();
    let done = false;
    try {
      done = document.execCommand("copy");
    } catch {
      done = false;
    }
    box.remove();
    return done;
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
