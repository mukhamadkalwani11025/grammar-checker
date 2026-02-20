import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { debounceTime, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { GeminiService } from '../services/gemini.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  imports: [
    IonicModule,
    ReactiveFormsModule,
    CommonModule
  ]
})
export class HomePage implements OnInit {

  textControl = new FormControl('');
  result: any = null;
  loading = false;

  constructor(private geminiService: GeminiService) {}

  ngOnInit() {

    this.textControl.valueChanges.pipe(

      debounceTime(1000), // tunggu 1 detik setelah berhenti mengetik

      switchMap(value => {
        if (!value || value.trim() === '') {
          this.result = null;
          return of(null);
        }

        this.loading = true;
        return this.geminiService.checkGrammar(value);
      })

    ).subscribe({
      next: (res) => {
        if (res) {
          this.result = res;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading = false;
      }
    });

  }
}
