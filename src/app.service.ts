import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class AppService {
    private products = [
        { id: 1, title: 'Asus' },
        { id: 2, title: 'Lenovo' },
    ];

    getAll() {
        return this.products;
    }

    addProduct(product: any) {
        const newProduct = {
            id: Date.now(),
            ...product,
        };
        this.products.push(newProduct);
        return newProduct;
    }

    getProduct(id: number) {
        const product = this.products.find(p => p.id === id);
        if (!product) throw new NotFoundException('Product not found');
        return product;
    }

    updateProduct(id: number, data: any) {
        const product = this.getProduct(id);
        Object.assign(product, data);
        return product;
    }

    deleteProduct(id: number) {
        const index = this.products.findIndex(p => p.id === id);
        if (index === -1) throw new NotFoundException('Product not found');
        this.products.splice(index, 1);
        return { message: 'Deleted successfully' };
    }
}
