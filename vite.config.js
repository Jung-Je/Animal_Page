import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 제출용: dist/index.html을 더블클릭해서 열어도(file://) 동작하도록 만든다.
// 브라우저는 파일로 연 페이지의 <script type="module">을 막기 때문에,
// 한 덩어리(iife)로 묶고 일반 defer 스크립트로 불러온다.
const fileProtocol = () => ({
  name: "file-protocol-html",
  enforce: "post",
  transformIndexHtml(html) {
    return html.replace(' type="module" crossorigin', " defer").replace(/ crossorigin/g, "");
  },
});

export default defineConfig({
  plugins: [react(), fileProtocol()],
  base: "./",
  build: {
    modulePreload: false,
    rollupOptions: {
      output: { format: "iife", inlineDynamicImports: true },
    },
  },
});
