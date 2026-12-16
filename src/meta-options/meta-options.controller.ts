import { Body, Controller, Post } from '@nestjs/common';
import { MetaOptionsService } from './providers/meta-options.service';
import { CreatePostMetaOptionDto } from './dtos/create-post-metaOptions.dto';

@Controller('meta-options')
export class MetaOptionsController {
    constructor(
        /**
         * Injecting metaservice
         */
        private readonly metaOptionService:MetaOptionsService
    ){}

    @Post()
    public create(@Body() CreatePostMetaOptionDto:CreatePostMetaOptionDto){
        return this.metaOptionService.create(CreatePostMetaOptionDto);
    }
}
