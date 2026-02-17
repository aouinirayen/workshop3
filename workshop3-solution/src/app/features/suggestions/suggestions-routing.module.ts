import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuggestionsComponent } from './suggestions.component';
import { SuggestionListComponent } from './suggestion-list/suggestion-list.component';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';

// Routes internes du module Suggestions
// Partie2 - Section 2a : Routage interne du module Suggestions
const routes: Routes = [
  {
    path: '',           // /suggestions → composant racine du module
    component: SuggestionsComponent,
    children: [
      {
        path: '',                  // /suggestions → SuggestionListComponent
        component: SuggestionListComponent
      },
      {
        path: ':id',               // /suggestions/:id → SuggestionDetailsComponent (route paramétrée)
        component: SuggestionDetailsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuggestionsRoutingModule {}
