import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchClosedAt: {
      displayName: 'BatchClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchOpenedAt: {
      displayName: 'BatchOpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    evidenceChecklist: {
      displayName: 'EvidenceChecklist';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    intakeWeightKg: {
      displayName: 'IntakeWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    millingParameters: {
      displayName: 'MillingParameters';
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
  };

  /**
   * Opens a new production batch by recording grain intake details and initializing the evidence checklist.
   */
  export interface Params {
    readonly batchClosedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchOpenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceChecklist?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grainType: ActionParam.PrimitiveType<'string'>;

    readonly intakeWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly millingParameters: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new production batch by recording grain intake details and initializing the evidence checklist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new production batch by recording grain intake details and initializing the evidence checklist.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchClosedAt]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchOpenedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [evidenceChecklist]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grainType
 * @param {ActionParam.PrimitiveType<"double">} intakeWeightKg
 * @param {ActionParam.PrimitiveType<"string">} millingParameters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openProductionBatch extends ActionDefinition<openProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openProductionBatch';
    description: 'Opens a new production batch by recording grain intake details and initializing the evidence checklist.';
    displayName: 'Open Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: openProductionBatch.ParamsDefinition;
    rid: 'ri.action.open-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-production-batch';

    signatures: openProductionBatch.Signatures;
  };
  apiName: 'openProductionBatch';
  type: 'action';
  unsanitizedApiName: 'open-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const openProductionBatch: openProductionBatch = {
  apiName: 'openProductionBatch',
  type: 'action',
  unsanitizedApiName: 'open-production-batch',
  osdkMetadata: $osdkMetadata,
};
