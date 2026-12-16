import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MetaOption } from '../entities/meta-options.entity';
import { Repository } from 'typeorm';
import { CreatePostMetaOptionDto } from '../dtos/create-post-metaOptions.dto';

@Injectable()
export class MetaOptionsService {
    constructor(
        /**
         * injecting repository
         */
        @InjectRepository(MetaOption)
        private readonly metaOptionrepository:Repository<MetaOption>
    ){}

    public async create(CreatePostMetaOptionDto:CreatePostMetaOptionDto){
        let metaOption=this.metaOptionrepository.create(CreatePostMetaOptionDto);

        return this.metaOptionrepository.save(metaOption)
    }
}
