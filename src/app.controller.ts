import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    ParseIntPipe,
} from "@nestjs/common";
import { AppService } from "./app.service";

@Controller('products')
export class AppController {
    constructor(private readonly appService: AppService) {}

    @Get()
    getAll() {
        return this.appService.getAll();
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number) {
        return this.appService.getProduct(id);
    }

    @Post()
    create(@Body() product: any) {
        return this.appService.addProduct(product);
    }

    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() data: any,
    ) {
        return this.appService.updateProduct(id, data);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.appService.deleteProduct(id);
    }
}
