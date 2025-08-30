import { Component, ChangeDetectionStrategy, output, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Component({
  selector: 'cdt-search-box',
  template: `
    <div class="search-box">
      <div class="input-group">
        <input
          type="text"
          class="form-control"
          placeholder="Search articles by content..."
          [value]="searchTerm()"
          (input)="onSearchInput($event)"
          (keyup.enter)="onSearch()"
        />
        <div class="input-group-append">
          <button class="btn btn-outline-primary" type="button" (click)="onSearch()">
            <i class="ion-search"></i>
          </button>
          @if (searchTerm()) {
            <button class="btn btn-outline-secondary" type="button" (click)="clearSearch()">
              <i class="ion-close"></i>
            </button>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .search-box {
      margin-bottom: 1rem;
    }
    
    .input-group-append {
      display: flex;
    }
    
    .input-group-append .btn {
      border-left: 0;
    }
    
    .input-group-append .btn:first-child {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
    
    .form-control:focus {
      border-color: #5cb85c;
      box-shadow: 0 0 0 0.2rem rgba(92, 184, 92, 0.25);
    }
  `],
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBoxComponent {
  placeholder = input<string>('Search...');
  initialValue = input<string>('');
  
  searchQuery = output<string>();
  clear = output<void>();
  
  searchTerm = signal(this.initialValue());
  private readonly searchSubject = new Subject<string>();
  
  constructor() {
    // Auto-search with debounce
    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(term => {
      this.searchQuery.emit(term);
    });
    
    // Initialize search term if provided
    if (this.initialValue()) {
      this.searchTerm.set(this.initialValue());
    }
  }
  
  onSearchInput(event: Event) {
    const target = event.target as HTMLInputElement;
    const value = target.value.trim();
    this.searchTerm.set(value);
    this.searchSubject.next(value);
  }
  
  onSearch() {
    this.searchQuery.emit(this.searchTerm());
  }
  
  clearSearch() {
    this.searchTerm.set('');
    this.searchQuery.emit('');
    this.clear.emit();
  }
}
