import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ActivityEntity } from '@modules/core/entities/activity.entity';
import { ClassificationEntity } from '@modules/core/entities/classification.entity';
import { CategoryEntity } from '@modules/core/entities/category.entity';
import { EstablishmentEntity } from '@modules/core/entities/establishment.entity';
import { CatalogueEntity } from '@modules/common/catalogue/catalogue.entity';
import { EstablishmentAddressEntity } from '@modules/core/entities/establishment-address.entity';
import { EstablishmentContactPersonEntity } from '@modules/core/entities/establishment-contact-person.entity';
import { CadastreEntity } from '@modules/core/entities/cadastre.entity';
import { InspectionEntity } from '@modules/core/entities/inspection.entity';
import { InactivationCauseEntity } from '@modules/core/entities/inactivation-cause.entity';
import { AssignmentEntity } from '@modules/core/entities/assignment.entity';
import { ProcessStateEntity } from '@modules/core/entities/process-state.entity';
import { ProcessGuideEntity } from '@modules/core/entities/process-guide.entity';
import { ProfessionalTitleEntity } from '@modules/core/entities/professional-title.entity';
import { CredentialEntity } from '@modules/core/entities/credential.entity';
import { LandTransportEntity } from '@modules/core/entities/land-transport.entity';
import { AdventureModalityEntity } from '@modules/core/entities/adventure-modality.entity';
import { LanguageEntity } from '@modules/core/entities/language.entity';
import { ProtectedAreaEntity } from '@modules/core/entities/protected-area.entity';
import { FileEntity } from '@modules/common/file/file.entity';

@Entity('processes', { schema: 'core' })
export class ProcessEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    default: () => 'CURRENT_timestampP',
    comment: 'Fecha de creacion del registro',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
    default: () => 'CURRENT_timestampP',
    comment: 'Fecha de actualizacion de la ultima actualizacion del registro',
  })
  updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'timestamptz',
    nullable: true,
    comment: 'Fecha de eliminacion del registro',
  })
  deletedAt: Date;

  @Column({
    name: 'enabled',
    type: 'boolean',
    default: true,
    comment: 'true=visible, false=no visible',
  })
  enabled: boolean;

  /** Inverse Relationship **/
  @OneToMany(() => AdventureModalityEntity, (entity) => entity.establishment)
  adventureModalities: AdventureModalityEntity[];

  @OneToMany(() => LanguageEntity, (entity) => entity.establishment)
  languages: LanguageEntity[];

  @OneToMany(() => ProtectedAreaEntity, (entity) => entity.establishment)
  protectedAreas: ProtectedAreaEntity[];

  @OneToOne(() => EstablishmentAddressEntity, (entity) => entity.process)
  establishmentAddress: EstablishmentAddressEntity;

  @OneToOne(() => EstablishmentContactPersonEntity, (entity) => entity.process)
  establishmentContactPerson: EstablishmentContactPersonEntity;

  @OneToOne(() => CadastreEntity, (entity) => entity.process)
  cadastre: CadastreEntity;

  @OneToOne(() => InspectionEntity, (entity) => entity.process)
  actualInspection: InspectionEntity;

  @OneToMany(() => InspectionEntity, (entity) => entity.process)
  inspections: InspectionEntity[];

  @OneToMany(() => InactivationCauseEntity, (entity) => entity.process)
  inactivationCauses: InactivationCauseEntity[];

  @OneToOne(() => AssignmentEntity, (entity) => entity.process)
  assignment: AssignmentEntity;

  @OneToMany(() => AssignmentEntity, (entity) => entity.process)
  assignments: AssignmentEntity[];

  @OneToMany(() => ProcessStateEntity, (entity) => entity.process)
  processStates: ProcessStateEntity[];

  @OneToMany(() => ProcessGuideEntity, (entity) => entity.process)
  processGuides: ProcessGuideEntity[];

  @OneToMany(() => CredentialEntity, (entity) => entity.process)
  credentials: CredentialEntity[];

  @OneToOne(() => LandTransportEntity, (entity) => entity.process)
  landTransport: LandTransportEntity;

  @OneToOne(() => FileEntity, (entity) => entity.modelId)
  file: FileEntity;

  /** Foreign Keys **/
  @ManyToOne(() => ActivityEntity, { nullable: true })
  @JoinColumn({ name: 'activity_id' })
  activity: ActivityEntity;
  @Column({
    type: 'uuid',
    name: 'activity_id',
    nullable: true,
    comment: '',
  })
  activityId: string;

  @ManyToOne(() => ClassificationEntity, { nullable: true })
  @JoinColumn({ name: 'classification_id' })
  classification: ClassificationEntity;
  @Column({
    type: 'uuid',
    name: 'classification_id',
    nullable: true,
    comment: '',
  })
  classificationId: string;

  @ManyToOne(() => CategoryEntity, { nullable: true })
  @JoinColumn({ name: 'category_id' })
  category: CategoryEntity;
  @Column({
    type: 'uuid',
    name: 'category_id',
    nullable: true,
    comment: '',
  })
  categoryId: string;

  @ManyToOne(() => EstablishmentEntity, { nullable: true })
  @JoinColumn({ name: 'establishment_id' })
  establishment: EstablishmentEntity;
  @Column({
    type: 'uuid',
    name: 'establishment_id',
    nullable: true,
    comment: '',
  })
  establishmentId: string;

  @ManyToOne(() => CatalogueEntity, { nullable: true })
  @JoinColumn({ name: 'local_type_id' })
  localType: CatalogueEntity;
  @Column({
    type: 'uuid',
    name: 'local_type_id',
    nullable: true,
    comment: '',
  })
  localTypeId: string;

  @ManyToOne(() => CatalogueEntity, { nullable: true })
  @JoinColumn({ name: 'legal_entity_id' })
  legalEntity: CatalogueEntity;
  @Column({
    type: 'uuid',
    name: 'legal_entity_id',
    nullable: true,
    comment: '',
  })
  legalEntityId: string;

  @ManyToOne(() => CatalogueEntity, { nullable: true })
  @JoinColumn({ name: 'type_id' })
  type: CatalogueEntity;
  @Column({
    type: 'uuid',
    name: 'type_id',
    nullable: true,
    comment: '',
  })
  typeId: string;

  @ManyToOne(() => CatalogueEntity, { nullable: true })
  @JoinColumn({ name: 'inactivation_cause_type_id' })
  inactivationCauseType: CatalogueEntity;
  @Column({
    type: 'uuid',
    name: 'inactivation_cause_type_id',
    nullable: true,
    comment: '',
  })
  inactivationCauseTypeId: string;

  @ManyToOne(() => CatalogueEntity, { nullable: true })
  @JoinColumn({ name: 'state_id' })
  state: CatalogueEntity;
  @Column({
    type: 'uuid',
    name: 'state_id',
    nullable: true,
    comment: '',
  })
  stateId: string;

  @ManyToOne(() => ProfessionalTitleEntity, { nullable: true })
  @JoinColumn({ name: 'professional_title_id' })
  professionalTitle: ProfessionalTitleEntity;
  @Column({
    type: 'uuid',
    name: 'professional_title_id',
    nullable: true,
    comment: '',
  })
  professionalTitleId: string;

  @ManyToOne(() => CatalogueEntity, { nullable: true })
  @JoinColumn({ name: 'driver_license_id' })
  driverLicense: CatalogueEntity;
  @Column({
    type: 'uuid',
    name: 'driver_license_id',
    nullable: true,
    comment: 'Licencia de conducir guia',
  })
  driverLicenseId: string;

  /** Columns **/
  @Column({
    name: 'registered_at',
    type: 'timestamptz',
    nullable: true,
    comment: 'Fecha de envió de la solicitud del registro',
  })
  registeredAt: Date;

  @Column({
    name: 'attended_at',
    type: 'timestamptz',
    nullable: true,
    comment:
      'Fecha de atencion de la solicitud del registro (Finalización de la gestión de la solicitud)',
  })
  attendedAt: Date;

  @Column({
    name: 'started_at',
    type: 'timestamptz',
    nullable: true,
    comment: 'Fecha de inicio de la creación de la solicitud',
  })
  startedAt: Date;

  @Column({
    name: 'ended_at',
    type: 'timestamptz',
    nullable: true,
    comment: 'Fecha de finalizacion de la creación de la solicitud',
  })
  endedAt: Date;

  @Column({
    name: 'has_tourist_activity_document',
    type: 'boolean',
    nullable: true,
    comment: '',
  })
  hasTouristActivityDocument: boolean;

  @Column({
    name: 'has_person_designation',
    type: 'boolean',
    nullable: true,
    comment: '',
  })
  hasPersonDesignation: boolean;

  @Column({
    name: 'is_protected_area',
    type: 'boolean',
    default: false,
    comment: '',
  })
  isProtectedArea: boolean;

  @Column({
    name: 'has_protected_area_contract',
    type: 'boolean',
    nullable: true,
    comment: '',
  })
  hasProtectedAreaContract: boolean;

  @Column({
    name: 'inspection_expiration_at',
    type: 'timestamptz',
    nullable: true,
    comment: '',
  })
  inspectionExpirationAt: Date;

  @Column({
    name: 'total_men',
    type: 'integer',
    default: 0,
    comment: '',
  })
  totalMen: number;

  @Column({
    name: 'total_women',
    type: 'integer',
    default: 0,
    comment: '',
  })
  totalWomen: number;

  @Column({
    name: 'total_men_disability',
    type: 'integer',
    default: 0,
    comment: '',
  })
  totalMenDisability: number;

  @Column({
    name: 'total_women_disability',
    type: 'integer',
    default: 0,
    comment: '',
  })
  totalWomenDisability: number;

  @Column({
    name: 'has_land_use',
    type: 'boolean',
    nullable: true,
    comment: '',
  })
  hasLandUse: boolean;

  @Column({
    name: 'observation',
    type: 'varchar',
    nullable: true,
    comment: 'Observacion para las inactivaciones de registro',
  })
  observation: string;

  @Column({
    name: 'id_temp',
    type: 'bigint',
    nullable: true,
    comment: 'Codigo de la tabla migrada',
  })
  idTemp: number;
}
