import { Injectable, Inject } from '@nestjs/common';
import { PaginationQueryDto } from '../dtos/pagination-query';
import { ObjectLiteral, Repository } from 'typeorm';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';
import { Paginated } from '../interfaces/paginated.interface';
@Injectable()
export class PaginationProviderService {
  constructor(@Inject(REQUEST) private readonly request: Request) {}

  public async paginateQuery<T extends ObjectLiteral>(
    paginationQuery: PaginationQueryDto,
    repository: Repository<T>,
  ):Promise<Paginated<T>> {
    let results = await repository.find({
      skip: (paginationQuery.page - 1) * paginationQuery.limit,
      take: paginationQuery.limit,
    });

    const baseUrl = this.request.protocol + '://' + this.request.headers.host;
    const newurl = new URL(this.request.url, baseUrl);

    const totalItems = await repository.count();
    const totalPages = Math.ceil(totalItems / paginationQuery.limit);
    const nextPage =
      paginationQuery.page === totalPages
        ? paginationQuery.page
        : paginationQuery.page + 1;
    const previousPage =
      paginationQuery.page === 1
        ? paginationQuery.page
        : paginationQuery.page - 1;

    const finalResponse: Paginated<T> = {
      data: results,
      meta: {
        itemsPerPage: paginationQuery.limit,
        totalItems: totalItems,
        currentpage: paginationQuery.page,
        totalPages: totalPages,
      },
      links: {
        first: `${newurl.origin}${newurl.pathname}?limit=${paginationQuery.limit}&page=1`,
        last: `${newurl.origin}${newurl.pathname}?limit=${paginationQuery.limit}&page=${totalPages}`,
        current: `${newurl.origin}${newurl.pathname}?limit=${paginationQuery.limit}&page=${paginationQuery.page}`,
        next: `${newurl.origin}${newurl.pathname}?limit=${paginationQuery.limit}&page=${nextPage}`,
        previous: `${newurl.origin}${newurl.pathname}?limit=${paginationQuery.limit}&page=${previousPage}`,
      },
    };
    return finalResponse;
  }
}
