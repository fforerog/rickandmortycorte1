import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../models/api-response';

@Injectable({
  providedIn: 'root',
})
export class RickAndMortyServices {
  
  constructor(private http: HttpClient) { }

  getCharacters(page: number = 1): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`https://rickandmortyapi.com/api/character/?page=${page}`);
  }
  getcharacterById(id: number): Observable<any> {
    return this.http.get<any>(`https://rickandmortyapi.com/api/character/${id}`);
  }
  getCharactersByName(name: string) {
  return this.http.get<any>(
    `https://rickandmortyapi.com/api/character/?name=${name}`);
  }
getCharactersFiltered(name?: string, status?: string) {
  const params = new URLSearchParams();

  if (name) {
    params.append('name', name);
  }

  if (status && status !== 'all') {
    params.append('status', status);
  }

  const url = `https://rickandmortyapi.com/api/character/?${params.toString()}`;

  return this.http.get<any>(url);
}
}  
