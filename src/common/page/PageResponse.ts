import { Expose } from 'class-transformer';

export class PageResponse<T> {
  @Expose()
  totalPages: number;
  @Expose()
  totalItems: number;
  @Expose()
  first: boolean;
  @Expose()
  last: boolean;
  @Expose()
  currentPage: number;
  @Expose()
  data: T[];

  constructor(items: T[], meta: any) {
    this.data = items;
    this.totalPages = meta.totalPages;
    this.totalItems = meta.totalItems;
    this.first = meta.currentPage === 1;
    this.last = meta.currentPage === meta.totalPages;
    this.currentPage = meta.currentPage;
  }
}
