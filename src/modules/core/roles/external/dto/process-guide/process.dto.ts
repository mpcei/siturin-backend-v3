import { IsDate, IsNotEmpty, IsObject, IsOptional, ValidateIf } from 'class-validator';
import { isDateValidationOptions, isNotEmptyValidationOptions } from '@utils/dto-validation';
import { Type } from 'class-transformer';
import { CatalogueProcessesTypeEnum } from '@modules/core/utils/enums';

export class ProcessDto {
  @IsObject()
  @IsNotEmpty(isNotEmptyValidationOptions())
  readonly type: any;

  @IsObject()
  @IsNotEmpty(isNotEmptyValidationOptions())
  readonly activity: any;

  @IsOptional()
  @IsObject()
  @IsNotEmpty(isNotEmptyValidationOptions())
  readonly classification: any;

  @IsOptional() //review
  @IsObject()
  // @IsNotEmpty(isNotEmptyValidationOptions())
  readonly category: any;

  @IsObject()
  @IsNotEmpty(isNotEmptyValidationOptions())
  readonly geographicArea: any;

  @IsOptional()
  @IsObject()
  @IsNotEmpty(isNotEmptyValidationOptions())
  readonly driverLicense: any;

  @ValidateIf(
    (o: ProcessDto) =>
      o.type?.code === CatalogueProcessesTypeEnum.registration ||
      o.type?.code === CatalogueProcessesTypeEnum.new_classification_update,
  )
  @IsNotEmpty(isNotEmptyValidationOptions())
  @IsObject()
  readonly professionalTitle: any;

  @Type(() => Date)
  @IsDate(isDateValidationOptions())
  @IsNotEmpty(isNotEmptyValidationOptions())
  readonly startedAt: Date;

  @Type(() => Date)
  @IsDate(isDateValidationOptions())
  @IsNotEmpty(isNotEmptyValidationOptions())
  readonly endedAt: Date;
}
