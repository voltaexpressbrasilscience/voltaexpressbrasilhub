// O servidor local abre o Hub com os tipos certos e não entrega nada fora da pasta.
// Uso: node --test scripts/testar_servir.mjs
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { request } from "node:http";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";

let processo, porta;
before(async () => {
  processo = spawn(process.execPath, [fileURLToPath(new URL("servir.mjs", import.meta.url))], { env: { ...process.env, PORT: "0" } });
  porta = await new Promise((ok, falha) => {
    processo.stdout.on("data", (texto) => { const achou = /localhost:(\d+)/.exec(texto); if (achou) ok(achou[1]); });
    processo.on("exit", () => falha(new Error("o servidor não subiu")));
  });
});
after(() => processo.kill());

// http.request manda o caminho como está; o fetch resolveria os "..".
const pede = (path) => new Promise((ok, falha) => {
  request({ host: "localhost", port: porta, path }, (res) => { res.resume(); res.on("end", () => ok([res.statusCode, res.headers["content-type"]])); }).on("error", falha).end();
});

test("a página, os módulos e os dados abrem com o tipo certo", async () => {
  assert.deepEqual(await pede("/"), [200, "text/html; charset=utf-8"]);
  assert.deepEqual(await pede("/js/main.js?v=1"), [200, "text/javascript; charset=utf-8"]);
  assert.deepEqual(await pede("/shared/tokens.css"), [200, "text/css; charset=utf-8"]);
});
test("o que não existe, o que fica fora da pasta e os arquivos ocultos dão 404", async () => {
  for (const caminho of ["/nao-existe.js", "/..%2f..%2fpackage.json", "/..%5c..%5cpackage.json", "/.git", "/.gitignore", "/%"]) {
    assert.equal((await pede(caminho))[0], 404, caminho);
  }
});
