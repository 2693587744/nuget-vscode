import * as vscode from 'vscode';

export function l10n(en: string, zh: string): string {
  return (vscode.env.language || '').toLowerCase().startsWith('zh') ? zh : en;
}
