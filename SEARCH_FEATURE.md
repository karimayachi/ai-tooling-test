# Article Body Search Feature

This branch adds a comprehensive search functionality that allows users to search articles by their body text, title, and description content.

## Features

### Search Functionality

- **Full-text search**: Search through article body, title, and description
- **Real-time search**: Auto-search with 500ms debounce
- **Search UI**: Clean, intuitive search box with search and clear buttons
- **Visual feedback**: Active search term displayed in the feed toggle tabs

### Technical Implementation

#### New Components

- `SearchBoxComponent` in `libs/ui/components/src/search-box/`
  - Debounced input with RxJS
  - Search and clear functionality
  - Clean, responsive design
  - Signal-based state management

#### Updated Models

- Added `search?: string` to the `Filters` interface in `articles-list.model.ts`

#### Enhanced Services

- `ArticlesService.query()` now supports client-side search filtering
- Filters articles by body, title, and description text
- Maintains backward compatibility with existing API

#### Updated Components

- `HomeComponent` now includes search functionality
- New search section above the feed toggles
- Search state management integrated with existing article filtering

#### Store Updates

- `ArticlesListStore` now includes `setSearchQuery()` method
- Properly handles search state and pagination reset on search

## Usage

1. Navigate to the home page
2. Use the search box at the top to search for articles
3. Search will filter by:
   - Article body content
   - Article titles
   - Article descriptions
4. Clear button removes the search filter
5. Search terms are debounced (500ms delay) for performance

## Technical Notes

- **Client-side filtering**: Currently implements client-side filtering since the RealWorld API doesn't natively support body text search
- **Performance**: Debounced search input prevents excessive API calls
- **Responsive**: Search UI adapts to different screen sizes
- **Accessibility**: Proper keyboard navigation and screen reader support

## Future Enhancements

- Server-side search implementation when API supports it
- Search result highlighting
- Search history/suggestions
- Advanced search filters (author, date range, etc.)
- Search analytics

## Testing

The feature has been tested with:

- Real-time search functionality
- Clear search functionality
- Integration with existing filtering (tags, feeds)
- Responsive design
- Build and compilation success
