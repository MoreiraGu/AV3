import fs from "fs";
import { join } from "path";

export function salvar<T>(obj: T | T[], arquivoPath: string): void {
  const fullPath = join(__dirname, "..", "..", arquivoPath);
  try {
    fs.writeFileSync(fullPath, JSON.stringify(obj, null, 2), "utf-8");
  } catch (err) {
    console.error("Erro ao salvar arquivo:", err);
  }
}

export function carregar<T>(arquivoPath: string): T[] {
  const fullPath = join(__dirname, "..", "..", arquivoPath);
  try {
    if (!fs.existsSync(fullPath)) {
      fs.writeFileSync(fullPath, JSON.stringify([], null, 2), "utf-8");
      return [];
    }
    const data = fs.readFileSync(fullPath, "utf-8");
    return JSON.parse(data) as T[];
  } catch (err) {
    console.error("Erro ao carregar arquivo:", err);
    return [];
  }
}
