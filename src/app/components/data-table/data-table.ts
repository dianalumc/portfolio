import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Tag, TagVariant } from '../tag/tag';

export interface TableColumn {
  key: string;
  label: string;
  /** code: letra de código. pill: etiqueta con borde. */
  kind?: 'text' | 'code' | 'pill';
}

/** Una celda es un texto, un texto con enlace interno o una etiqueta. */
export type TableCell = string | { text: string; link?: string; tag?: { variant: TagVariant; icon: string } };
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

  protected cell(row: TableRow, key: string): Exclude<TableCell, string> {
    const value = row[key] ?? '';
    return typeof value === 'string' ? { text: value } : value;
  }
}
