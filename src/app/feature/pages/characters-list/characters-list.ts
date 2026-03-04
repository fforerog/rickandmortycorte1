import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RickAndMortyServices } from '../../../core/services/rick-and-morty-services';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-characters-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './characters-list.html',
  styleUrls: ['./characters-list.css']
})
export class CharactersList implements OnInit {
  characters: any[] = [];
  info: any = null;
  page: number = 1;
  loading: boolean = false;
  error: string | null = null;

  query: string = '';
  statusFilter: 'all' | 'alive' | 'dead' | 'unknown' = 'all';

  constructor(
    private rmService: RickAndMortyServices,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCharacters(1);
  }

  setStatus(s: 'all'|'alive'|'dead'|'unknown'){
  this.statusFilter = s;
  this.searchByName();
  }

  applyFilters(){
    if(!this.characters || this.characters.length===0) return;
    const q = this.query?.trim().toLowerCase() || '';
    this.characters = this.characters.filter((c:any)=>{
      const matchesQuery = q === '' || c.name.toLowerCase().includes(q);
      const matchesStatus = this.statusFilter === 'all' || c.status.toLowerCase() === this.statusFilter;
      return matchesQuery && matchesStatus;
    });
  }

  loadCharacters(page: number = 1): void {
    this.loading = true;
    this.error = null;

    this.rmService.getCharacters(page).subscribe({
      next: (res) => {
        this.characters = Array.isArray(res.results) ? res.results : [];
        this.info = res.info || null;
        this.page = page;
        this.loading = false;
        this.cdr.detectChanges();  // 👈 AÑADIR ESTO
      },
      error: (err) => {
        this.error = err?.message || 'Error loading characters';
        this.characters = [];
        this.loading = false;
        this.cdr.detectChanges();  // 👈 AÑADIR ESTO
      }
    });
  }
searchByName(): void {
  console.log("BUSCANDO:", this.query, this.statusFilter);

  const name = this.query?.trim();
  const status = this.statusFilter;

  if (!name && status === 'all') {
    this.loadCharacters(1);
    return;
  }

  this.loading = true;
  this.error = null;

  this.rmService.getCharactersFiltered(name, status)
    .subscribe({
      next: (res) => {
        this.characters = Array.isArray(res.results) ? res.results : [];
        this.info = res.info || null;
        this.loading = false;
        this.cdr.detectChanges();  // 👈 CLAVE
      },
      error: () => {
        this.characters = [];
        this.error = 'No characters found';
        this.loading = false;
        this.cdr.detectChanges();  // 👈 CLAVE
      }
    });
}
}
