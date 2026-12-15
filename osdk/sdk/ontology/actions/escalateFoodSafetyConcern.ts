import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateFoodSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedBatchId: {
      displayName: 'AffectedBatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernType: {
      displayName: 'ConcernType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates and escalates a food-safety concern (mycotoxin contamination, foreign-material detection) linked to a production batch.
   */
  export interface Params {
    readonly affectedBatchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly concernId: ActionParam.PrimitiveType<'string'>;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and escalates a food-safety concern (mycotoxin contamination, foreign-material detection) linked to a production batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateFoodSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateFoodSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and escalates a food-safety concern (mycotoxin contamination, foreign-material detection) linked to a production batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [affectedBatchId]
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} concernId
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateFoodSafetyConcern extends ActionDefinition<escalateFoodSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateFoodSafetyConcern';
    description: 'Creates and escalates a food-safety concern (mycotoxin contamination, foreign-material detection) linked to a production batch.';
    displayName: 'Escalate Food Safety Concern';
    modifiedEntities: {
      FoodSafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateFoodSafetyConcern.ParamsDefinition;
    rid: 'ri.action.escalate-food-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-food-safety-concern';

    signatures: escalateFoodSafetyConcern.Signatures;
  };
  apiName: 'escalateFoodSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'escalate-food-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateFoodSafetyConcern: escalateFoodSafetyConcern = {
  apiName: 'escalateFoodSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'escalate-food-safety-concern',
  osdkMetadata: $osdkMetadata,
};
