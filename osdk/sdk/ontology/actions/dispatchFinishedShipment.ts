import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFinishedShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allergenLabelVerified: {
      displayName: 'AllergenLabelVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    destinationFacility: {
      displayName: 'DestinationFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippedAt: {
      displayName: 'ShippedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Dispatches a finished-product shipment after verifying allergen labeling and quality checks.
   */
  export interface Params {
    readonly allergenLabelVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly shippedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a finished-product shipment after verifying allergen labeling and quality checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFinishedShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFinishedShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches a finished-product shipment after verifying allergen labeling and quality checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allergenLabelVerified]
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [shippedAt]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFinishedShipment extends ActionDefinition<dispatchFinishedShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFinishedShipment';
    description: 'Dispatches a finished-product shipment after verifying allergen labeling and quality checks.';
    displayName: 'Dispatch Finished Product Shipment';
    modifiedEntities: {
      FinishedProductShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFinishedShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-finished-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-finished-shipment';

    signatures: dispatchFinishedShipment.Signatures;
  };
  apiName: 'dispatchFinishedShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-finished-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFinishedShipment: dispatchFinishedShipment = {
  apiName: 'dispatchFinishedShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-finished-shipment',
  osdkMetadata: $osdkMetadata,
};
