import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Tag } from '../entities/tags.entity';
import { In, Repository } from 'typeorm';
import { CreateTagDto } from '../dtos/create-tag.dto';

@Injectable()
export class TagsService {
    constructor(
        /**
         * inject tag repo
         */
        @InjectRepository(Tag)
        private readonly tagRepo:Repository<Tag>
    ){}

    public async create(createTagDto:CreateTagDto){
        let tag=this.tagRepo.create(createTagDto);
        return this.tagRepo.save(tag)
    }

    public async findMultipleTags(tags:number[]){
        let result=await this.tagRepo.find({
            where:{
                id:In(tags)
            },
        });
        return result;
    }
    public async delete(id:number){
        await this.tagRepo.delete(id)
        return {deleted:true,id}
    }

    public async softRemove(id:number){
        await this.tagRepo.softDelete(id);
                return {deleted:true,id}

    }
}
