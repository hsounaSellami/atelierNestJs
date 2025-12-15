import { Body, Controller, Get, Param, Post, Query,Req,Res } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post("/hello")
  postHello(@Body('name') name: string){
    return this.appService.returnHello(name);    
  }

  @Post("/hello2")
  postHello2(@Query('name') name: string){
    return this.appService.returnHello(name);    
  }

   @Post("/hello3/:name")
  postHello3(@Param('name') name){
    return this.appService.returnHello(name);    
  }

}
