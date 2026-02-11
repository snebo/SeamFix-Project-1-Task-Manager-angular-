import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: false,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 30): string {
    const v = value ?? '';
    if (v.length <= limit) return v;
    return v.slice(0, limit) + '…';
  }
}
