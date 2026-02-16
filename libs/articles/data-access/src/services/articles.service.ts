import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from '@realworld/core/http-client';
import {
  Article,
  ArticleResponse,
  CreateArticle,
  EditArticle,
  MultipleCommentsResponse,
  SingleCommentResponse,
} from '@realworld/core/api-types';
import { HttpParams } from '@angular/common/http';
import { ArticlesListConfig } from '../models/articles-list.model';

@Injectable({ providedIn: 'root' })
export class ArticlesService {
  private readonly apiService = inject(ApiService);

  getArticle(slug: string): Observable<ArticleResponse> {
    return this.apiService.get<ArticleResponse>('/articles/' + slug);
  }

  getComments(slug: string): Observable<MultipleCommentsResponse> {
    return this.apiService.get<MultipleCommentsResponse>(`/articles/${slug}/comments`);
  }

  deleteArticle(slug: string): Observable<void> {
    return this.apiService.delete<void>('/articles/' + slug);
  }

  deleteComment(commentId: number, slug: string): Observable<void> {
    return this.apiService.delete<void>(`/articles/${slug}/comments/${commentId}`);
  }

  addComment(slug: string, comment: string): Observable<SingleCommentResponse> {
    return this.apiService.post<SingleCommentResponse, { comment: { body: string } }>(`/articles/${slug}/comments`, {
      comment: { body: comment },
    });
  }

  query(config: ArticlesListConfig): Observable<{ articles: Article[]; articlesCount: number }> {
    // Extract search from filters for client-side filtering
    const { search, ...apiFilters } = config.filters;

    return this.apiService
      .get<{ articles: Article[]; articlesCount: number }>(
        '/articles' + (config.type === 'FEED' ? '/feed' : ''),
        this.toHttpParams(apiFilters),
      )
      .pipe(
        map((response) => {
          // If no search term, return original response
          if (!search || search.trim() === '') {
            return response;
          }

          // Filter articles by body text content (client-side)
          const searchTerm = search.toLowerCase().trim();
          const filteredArticles = response.articles.filter(
            (article) =>
              article.body.toLowerCase().includes(searchTerm) ||
              article.title.toLowerCase().includes(searchTerm) ||
              article.description.toLowerCase().includes(searchTerm),
          );

          return {
            articles: filteredArticles,
            articlesCount: filteredArticles.length,
          };
        }),
      );
  }

  publishArticle(article: CreateArticle): Observable<ArticleResponse> {
    return this.apiService.post<ArticleResponse, CreateArticle>('/articles/', article);
  }

  editArticle(article: EditArticle, slug: string): Observable<ArticleResponse> {
    return this.apiService.put<ArticleResponse, EditArticle>('/articles/' + slug, article);
  }

  private toHttpParams(params: Record<string, unknown>) {
    return Object.getOwnPropertyNames(params).reduce((p, key) => p.set(key, String(params[key])), new HttpParams());
  }
}
