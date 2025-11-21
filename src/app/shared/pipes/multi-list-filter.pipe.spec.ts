import { MultiListFilterPipe } from './multi-list-filter.pipe';
import { DatePipe } from '@angular/common'

describe('MultiListFilterPipe', () => {
  let datepipe: DatePipe
  it('create an instance', () => {
    const pipe = new MultiListFilterPipe(datepipe);
    expect(pipe).toBeTruthy();
  });
});
