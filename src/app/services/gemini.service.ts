import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {

  private apiKey = 'AIzaSyAL8Z9kc9DGSRZ2fqnHD9rRw9lNWbkDnDc';
  private apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${this.apiKey}`;

  constructor(private http: HttpClient) {}

  checkGrammar(text: string) {
    const body = {
      contents: [{
        parts: [{
          text: `Check grammar for: ${text}. Return valid JSON { "status": "Correct/Incorrect", "correction": "..." }`
        }]
      }]
    };

    return this.http.post<any>(this.apiUrl, body).pipe(
      map(response => {
        let resultText = response.candidates[0].content.parts[0].text;

        resultText = resultText
          .replace(/```json/g, '')
          .replace(/```/g, '')
          .trim();

        return JSON.parse(resultText);
      })
    );
  }
}
