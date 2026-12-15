import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGrainIntakeInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ashContentPercent: {
      displayName: 'AshContentPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grainType: {
      displayName: 'GrainType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    supplierId: {
      displayName: 'SupplierId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    weightKg: {
      displayName: 'WeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records quality inspection results (moisture, ash content, granulation) for received grain.
   */
  export interface Params {
    readonly ashContentPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grainType: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly moisturePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly supplierId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records quality inspection results (moisture, ash content, granulation) for received grain.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGrainIntakeInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGrainIntakeInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records quality inspection results (moisture, ash content, granulation) for received grain.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [ashContentPercent]
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grainType
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"double">} [moisturePercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} supplierId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightKg
 */
export interface recordGrainIntakeInspection extends ActionDefinition<recordGrainIntakeInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGrainIntakeInspection';
    description: 'Records quality inspection results (moisture, ash content, granulation) for received grain.';
    displayName: 'Record Grain Intake Inspection';
    modifiedEntities: {
      GrainIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGrainIntakeInspection.ParamsDefinition;
    rid: 'ri.action.record-grain-intake-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-grain-intake-inspection';

    signatures: recordGrainIntakeInspection.Signatures;
  };
  apiName: 'recordGrainIntakeInspection';
  type: 'action';
  unsanitizedApiName: 'record-grain-intake-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGrainIntakeInspection: recordGrainIntakeInspection = {
  apiName: 'recordGrainIntakeInspection',
  type: 'action',
  unsanitizedApiName: 'record-grain-intake-inspection',
  osdkMetadata: $osdkMetadata,
};
