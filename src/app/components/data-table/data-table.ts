import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Tag, TagVariant } from '../tag/tag';

export interface TableColumn {
  key: string;
  label: string;
  /** code: letra de código. pill: etiqueta con borde. short: en una sola línea. */
  kind?: 'text' | 'code' | 'pill' | 'short';
}

/** Una celda es un texto, un texto con enlace interno, una etiqueta o varias. */
export type TableCell = string | string[] | { text: string; link?: string; tag?: { variant: TagVariant; icon: string } };
export type TableRow = Record<string, TableCell>;

/** Tabla de lectura. La fila bajo el puntero se resalta para no perder la línea. */
@Component({
  imports: [RouterLink, Tag],
  selector: 'app-data-table',
  templateUrl: './data-table.html',
  styleUrl: './data-table.css',
})
export class DataTable {
  /** Nombre de la tabla para lectores de pantalla. */
  readonly label = input.required<string>();
  readonly columns = input.required<TableColumn[]>();
  readonly rows = input.required<TableRow[]>();

  /** En celular, cada fila pasa a ser una tarjeta. */
  readonly cards = input(false);

  protected cell(row: TableRow, key: string): Exclude<TableCell, string | string[]> & { tags?: string[] } {
    const value = row[key] ?? '';
    if (Array.isArray(value)) return { text: '', tags: value };
    return typeof value === 'string' ? { text: value } : value;
  }
}
