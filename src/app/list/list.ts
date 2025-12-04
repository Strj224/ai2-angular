import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  items: string[] = [];
  newItem: string = '';

  addItem() {
    const val = this.newItem.trim();
    if (!val) return;
    this.items.push(val);
    this.newItem = '';
  }

  removeItem(i: number) {
    this.items.splice(i, 1);
  }
}
