import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Auth, User } from '@auth/decorators';
import { GuideTechnicianService } from '@modules/core/roles/guide-technician/services/guide-technician.service';
import { UserEntity } from '@auth/entities';
import { InactivationDto } from '@modules/core/roles/external/dto/process-guide/inactivation.dto';
import { ResponseHttpInterface } from '@utils/interfaces';
import { DocumentReviewDto } from '@modules/core/roles/guide-technician/dto/guide-technician';
import { FindProcessesDto } from '@modules/core/roles/guide-technician/dto/guide-technician/find-processes.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { ParseMultipartInterceptor } from '@utils/interceptors';

@ApiTags('Guide Technician')
@Auth()
@Controller('core/guide-technician/process-guides')
export class GuideTechnicianController {
  constructor(private service: GuideTechnicianService) {}

  @ApiOperation({ summary: 'Lista de tramites pendiente de revisión' })
  @Get('processes')
  async findProcessesByUser(@User() user: UserEntity, @Query() params: FindProcessesDto) {
    const serviceResponse = await this.service.findProcessesByUser(user, params);

    return {
      data: serviceResponse.data,
      pagination: serviceResponse.pagination,
      message: 'Consulta exitosa',
      title: 'Consulta',
    };
  }

  @ApiOperation({ summary: 'Tramite pendiente de revisión' })
  @Get('processes/:processId')
  async findProcessById(
    @Param('processId', ParseUUIDPipe) processId: string,
    @User() user: UserEntity,
    @Query('rolCode') rolCode: string,
    @Query('isCurrent') isCurrent: boolean,
  ) {
    const serviceResponse = await this.service.findProcessById(user, processId, rolCode, isCurrent);
    return {
      data: serviceResponse.data,
      message: serviceResponse.message,
      title: serviceResponse.title,
    };
  }

  @ApiOperation({ summary: 'Registration Result Technician' })
  @Post('processes/review')
  async saveResultProcessTechnician(
    @Body() payload: DocumentReviewDto,
    @User() user: UserEntity,
  ): Promise<ResponseHttpInterface> {
    const serviceResponse = await this.service.saveResultProcessTechnician(payload, user);

    return {
      data: serviceResponse.data,
      message: serviceResponse.message,
      title: serviceResponse.title,
    };
  }

  @ApiOperation({ summary: 'Registration Result Director' })
  @Post('processes/complete')
  async saveResultProcessDirector(
    @Body() payload: DocumentReviewDto,
    @User() user: UserEntity,
  ): Promise<ResponseHttpInterface> {
    const serviceResponse = await this.service.saveResultProcessDirector(payload, user);

    return {
      data: serviceResponse.data,
      message: serviceResponse.message,
      title: serviceResponse.title,
    };
  }

  @ApiOperation({ summary: 'Lista de establecimientos catastrados' })
  @Get('cadastres')
  async findCadastres(@Query() params: FindProcessesDto) {
    const serviceResponse = await this.service.findCadastres(params);

    return {
      data: serviceResponse.data,
      pagination: serviceResponse.pagination,
      message: 'Consulta exitosa',
      title: 'Consulta',
    };
  }

  @ApiOperation({ summary: 'Registration Inactivation' })
  @UseInterceptors(AnyFilesInterceptor(), ParseMultipartInterceptor)
  @Post('processes/inactivated')
  async createInactivation(
    @UploadedFiles() files: Express.Multer.File[],
    @Body('payload') payload: InactivationDto,
    @User() user: UserEntity,
  ): Promise<ResponseHttpInterface> {
    const file = files.find((file) => file.fieldname === 'file');

    if (!file) {
      throw new BadRequestException('No se recibió el archivo');
    }

    const serviceResponse = await this.service.createInactivation(payload, user, file);

    return {
      data: serviceResponse.data,
      message: serviceResponse.message,
      title: serviceResponse.title,
    };
  }
}
