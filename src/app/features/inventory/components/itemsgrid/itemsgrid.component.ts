import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { PRODUCTS } from "../../data/products";

@Component({
  selector: "app-itemsgrid",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./itemsgrid.component.html",
})
export class ItemsgridComponent {
  public products = PRODUCTS;

  public categories = [
    { id: 1, name: "All", image: "/images/products/image-1.png" },
    { id: 2, name: "Fruits", image: "/images/products/image-5.png" },
    { id: 3, name: "Vegetables", image: "/images/products/image-11.png" },
    { id: 4, name: "Bakery", image: "/images/products/image-3.png" },
    { id: 5, name: "Dairy & Eggs", image: "/images/products/image-2.png" },
    { id: 6, name: "Sweet", image: "/images/products/image-8.png" },
    { id: 7, name: "Healthy", image: "/images/products/image-13.png" },
    { id: 8, name: "Honey", image: "/images/products/image-4.png" },
    { id: 9, name: "Coffee", image: "/images/products/image-7.png" },
    { id: 10, name: "Oil", image: "/images/products/image-9.png" },
    { id: 11, name: "Spices", image: "/images/products/image-12.png" },
    { id: 12, name: "Butter", image: "/images/products/image-6.png" },
  ];

  public selectedCategory = this.categories[0];
  public filteredProducts = this.products;
  constructor(private router: Router) {}
  selectCategory(cat: any) {
    this.selectedCategory = cat;
    this.filteredProducts =
      cat.name === "All"
        ? this.products
        : this.products.filter((p) => p.categoryId === cat.id);
  }
  viewProductDetail(product: any) {
    this.router.navigate(["/inventory/product-detail", product.id]);
  }
}
