import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { ArticleListItemComponent } from './article-list-item/article-list-item.component';
import { PagerComponent } from '@realworld/ui/components';
import { ArticlesListStore } from '@realworld/articles/data-access';

@Component({
  selector: 'cdt-article-list',
  templateUrl: './article-list.component.html',
  imports: [ArticleListItemComponent, PagerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticleListComponent {
  private readonly articlesListStore = inject(ArticlesListStore);
  private readonly router = inject(Router);

  $totalPages = this.articlesListStore.totalPages;
  $articles = this.articlesListStore.articles.entities;
  /** Search term for filtering articles by body text */
  $searchTerm = signal('');
  /** Computed list of articles filtered by search term on body text */
  $filteredArticles = computed(() => {
    const term = this.$searchTerm().trim().toLowerCase();
    const list = this.$articles();
    return term
      ? list.filter(article => article.body.toLowerCase().includes(term))
      : list;
  });
  $listConfig = this.articlesListStore.listConfig;
  $isLoading = this.articlesListStore.getArticlesLoading;

  favorite(slug: string) {
    this.articlesListStore.favouriteArticle(slug);
  }

  unFavorite(slug: string) {
    this.articlesListStore.unFavouriteArticle(slug);
  }

  navigateToArticle(slug: string) {
    this.router.navigate(['/article', slug]);
  }

  setPage(page: number) {
    this.articlesListStore.setListPage(page);
    this.articlesListStore.loadArticles(this.$listConfig());
  }
}
