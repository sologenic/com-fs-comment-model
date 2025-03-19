/// <reference types="node" />
/// <reference types="node" />
import { type CallOptions, ChannelCredentials, Client, type ClientOptions, type ClientUnaryCall, type handleUnaryCall, Metadata, type ServiceError, type UntypedServiceImplementation } from "@grpc/grpc-js";
import _m0 from "protobufjs/minimal";
import { Comment, Comments, Counts, Order, SourceType, Status } from "./comment";
import { Empty } from "./google/protobuf/Empty";
import { Network } from "./sologenic/com-fs-utils-lib/models/metadata/metadata";
export declare const protobufPackage = "comment";
/**
 * Get the comments for:
 * - SourceType & Source
 * - List of commentIDs
 * - Account
 */
export interface CommentRequest {
    BaseRequest: BaseRequest | undefined;
    AdminRequest: AdminRequest | undefined;
    /** Pagination ID of the next comment as returned in the previous request */
    Offset?: number | undefined;
    /** The orderby instruction */
    Order?: Order | undefined;
}
export interface BaseRequest {
    Network?: Network | undefined;
    SourceType?: SourceType | undefined;
    Source?: string | undefined;
    Account?: string | undefined;
    CommentID: string[];
}
export interface AdminRequest {
    /** The status filter */
    Status?: Status | undefined;
    Reporter?: string | undefined;
}
export declare const CommentRequest: {
    encode(message: CommentRequest, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): CommentRequest;
    fromJSON(object: any): CommentRequest;
    toJSON(message: CommentRequest): unknown;
    create<I extends {
        BaseRequest?: {
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            Account?: string | undefined;
            CommentID?: string[] | undefined;
        } | undefined;
        AdminRequest?: {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & {
        BaseRequest?: ({
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            Account?: string | undefined;
            CommentID?: string[] | undefined;
        } & {
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            Account?: string | undefined;
            CommentID?: (string[] & string[] & { [K in Exclude<keyof I["BaseRequest"]["CommentID"], keyof string[]>]: never; }) | undefined;
        } & { [K_1 in Exclude<keyof I["BaseRequest"], keyof BaseRequest>]: never; }) | undefined;
        AdminRequest?: ({
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & { [K_2 in Exclude<keyof I["AdminRequest"], keyof AdminRequest>]: never; }) | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & { [K_3 in Exclude<keyof I, keyof CommentRequest>]: never; }>(base?: I | undefined): CommentRequest;
    fromPartial<I_1 extends {
        BaseRequest?: {
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            Account?: string | undefined;
            CommentID?: string[] | undefined;
        } | undefined;
        AdminRequest?: {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & {
        BaseRequest?: ({
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            Account?: string | undefined;
            CommentID?: string[] | undefined;
        } & {
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            Account?: string | undefined;
            CommentID?: (string[] & string[] & { [K_4 in Exclude<keyof I_1["BaseRequest"]["CommentID"], keyof string[]>]: never; }) | undefined;
        } & { [K_5 in Exclude<keyof I_1["BaseRequest"], keyof BaseRequest>]: never; }) | undefined;
        AdminRequest?: ({
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & { [K_6 in Exclude<keyof I_1["AdminRequest"], keyof AdminRequest>]: never; }) | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & { [K_7 in Exclude<keyof I_1, keyof CommentRequest>]: never; }>(object: I_1): CommentRequest;
};
export declare const BaseRequest: {
    encode(message: BaseRequest, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): BaseRequest;
    fromJSON(object: any): BaseRequest;
    toJSON(message: BaseRequest): unknown;
    create<I extends {
        Network?: Network | undefined;
        SourceType?: SourceType | undefined;
        Source?: string | undefined;
        Account?: string | undefined;
        CommentID?: string[] | undefined;
    } & {
        Network?: Network | undefined;
        SourceType?: SourceType | undefined;
        Source?: string | undefined;
        Account?: string | undefined;
        CommentID?: (string[] & string[] & { [K in Exclude<keyof I["CommentID"], keyof string[]>]: never; }) | undefined;
    } & { [K_1 in Exclude<keyof I, keyof BaseRequest>]: never; }>(base?: I | undefined): BaseRequest;
    fromPartial<I_1 extends {
        Network?: Network | undefined;
        SourceType?: SourceType | undefined;
        Source?: string | undefined;
        Account?: string | undefined;
        CommentID?: string[] | undefined;
    } & {
        Network?: Network | undefined;
        SourceType?: SourceType | undefined;
        Source?: string | undefined;
        Account?: string | undefined;
        CommentID?: (string[] & string[] & { [K_2 in Exclude<keyof I_1["CommentID"], keyof string[]>]: never; }) | undefined;
    } & { [K_3 in Exclude<keyof I_1, keyof BaseRequest>]: never; }>(object: I_1): BaseRequest;
};
export declare const AdminRequest: {
    encode(message: AdminRequest, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): AdminRequest;
    fromJSON(object: any): AdminRequest;
    toJSON(message: AdminRequest): unknown;
    create<I extends {
        Status?: Status | undefined;
        Reporter?: string | undefined;
    } & {
        Status?: Status | undefined;
        Reporter?: string | undefined;
    } & { [K in Exclude<keyof I, keyof AdminRequest>]: never; }>(base?: I | undefined): AdminRequest;
    fromPartial<I_1 extends {
        Status?: Status | undefined;
        Reporter?: string | undefined;
    } & {
        Status?: Status | undefined;
        Reporter?: string | undefined;
    } & { [K_1 in Exclude<keyof I_1, keyof AdminRequest>]: never; }>(object: I_1): AdminRequest;
};
export type CommentServiceService = typeof CommentServiceService;
export declare const CommentServiceService: {
    readonly get: {
        readonly path: "/comment.CommentService/Get";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: CommentRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => CommentRequest;
        readonly responseSerialize: (value: Comments) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Comments;
    };
    readonly count: {
        readonly path: "/comment.CommentService/Count";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Counts) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Counts;
    };
    readonly upsert: {
        readonly path: "/comment.CommentService/Upsert";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: Comment) => Buffer;
        readonly requestDeserialize: (value: Buffer) => Comment;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
    readonly delete: {
        readonly path: "/comment.CommentService/Delete";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
};
export interface CommentServiceServer extends UntypedServiceImplementation {
    get: handleUnaryCall<CommentRequest, Comments>;
    count: handleUnaryCall<BaseRequest, Counts>;
    upsert: handleUnaryCall<Comment, Empty>;
    delete: handleUnaryCall<BaseRequest, Empty>;
}
export interface CommentServiceClient extends Client {
    get(request: CommentRequest, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: CommentRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: CommentRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    count(request: BaseRequest, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    count(request: BaseRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    count(request: BaseRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    upsert(request: Comment, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    upsert(request: Comment, metadata: Metadata, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    upsert(request: Comment, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    delete(request: BaseRequest, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    delete(request: BaseRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    delete(request: BaseRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
}
export declare const CommentServiceClient: {
    new (address: string, credentials: ChannelCredentials, options?: Partial<ClientOptions>): CommentServiceClient;
    service: typeof CommentServiceService;
    serviceName: string;
};
type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;
export type DeepPartial<T> = T extends Builtin ? T : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>> : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>> : T extends {} ? {
    [K in keyof T]?: DeepPartial<T[K]>;
} : Partial<T>;
type KeysOfUnion<T> = T extends T ? keyof T : never;
export type Exact<P, I extends P> = P extends Builtin ? P : P & {
    [K in keyof P]: Exact<P[K], I[K]>;
} & {
    [K in Exclude<keyof I, KeysOfUnion<P>>]: never;
};
export {};
