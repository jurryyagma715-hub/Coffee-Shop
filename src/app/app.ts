import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  cartCount = 0;
  totalPrice = 0;

  selectedCategory = 'All';

  products = [
    {
      name: 'Hot Choco Coffee',
      price: 50,
      category: 'Hot',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348'
    },
    {
      name: 'Ice Milk Coffee',
      price: 55,
      category: 'Cold',
      image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096'
    },
    {
      name: 'Regular Coffee',
      price: 25,
      category: 'Hot',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93'
    },
    {
      name: 'Iced Americano',
      price: 60,
      category: 'Cold',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735'
    }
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
    this.cartCount++;
    this.totalPrice += item.price;
    alert(item.name + ' added to cart!');
  }

}
