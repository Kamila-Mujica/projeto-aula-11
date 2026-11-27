//Slides 7,8
import {
    Controller,
    Post,
    UploadedFile,
    UseInterceptors,
    BadRequestException,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';

@Controller('media')
export class MediaController {
    @Post('upload')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, cb) => {
                    const ext = file.mimetype === 'image/png'
                        ? '.png'
                        : '.jpg';

                    cb(null, randomUUID() + ext);
                },
            }),

            limits: {
                fileSize: 2 * 1024 * 1024,
            },

            fileFilter: (req, file, cb) => {
                if (!['image/jpeg', 'image/png'].includes(file.mimetype)) {
                    return cb(
                        new BadRequestException('Validation failed'),
                        false,
                    );
                }

                cb(null, true);
            },
        }),
    )
    upload(@UploadedFile() file: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('Validation failed');
        }

        return {
            url: `/uploads/${file.filename}`,
        };
    }
}
