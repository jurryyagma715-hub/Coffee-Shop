import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Menu {

  @Output() addItem = new EventEmitter<any>();

  selectedCategory = 'All';

  products = [
    { name: 'Hot Choco Coffee', price: 50, category: 'Hot' },
    { name: 'Ice Milk Coffee', price: 55, category: 'Cold' },
    { name: 'Regular Coffee', price: 25, category: 'Hot' },
    { name: 'Iced Americano', price: 60, category: 'Cold' }
  ];

  get filteredProducts() {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(
      p => p.category === this.selectedCategory
    );
  }

  setCategory(category: string) {
    this.selectedCategory = category;
  }

  addToCart(item: any) {
    this.addItem.emit(item);
    alert(item.name + ' added to cart!');
  }

}
