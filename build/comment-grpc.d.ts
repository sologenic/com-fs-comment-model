/// <reference types="node" />
/// <reference types="node" />
import { type CallOptions, ChannelCredentials, Client, type ClientOptions, type ClientUnaryCall, type handleUnaryCall, Metadata, type ServiceError, type UntypedServiceImplementation } from "@grpc/grpc-js";
import { BaseRequest, Comment, CommentRequest, Comments, Counts } from "./comment";
import { Empty } from "./google/protobuf/Empty";
export declare const protobufPackage = "comment";
export type CommentServiceService = typeof CommentServiceService;
export declare const CommentServiceService: {
    /** get comments using the filter */
    readonly get: {
        readonly path: "/comment.CommentService/Get";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: CommentRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => CommentRequest;
        readonly responseSerialize: (value: Comments) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Comments;
    };
    /** count comments */
    readonly count: {
        readonly path: "/comment.CommentService/Count";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Counts) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Counts;
    };
    /** Upsert a comment */
    readonly upsert: {
        readonly path: "/comment.CommentService/Upsert";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: Comment) => Buffer;
        readonly requestDeserialize: (value: Buffer) => Comment;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
    /** Delete a comment: Only used to clean up incorrectly formatted comments (see consumer) */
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
    /** get comments using the filter */
    get: handleUnaryCall<CommentRequest, Comments>;
    /** count comments */
    count: handleUnaryCall<BaseRequest, Counts>;
    /** Upsert a comment */
    upsert: handleUnaryCall<Comment, Empty>;
    /** Delete a comment: Only used to clean up incorrectly formatted comments (see consumer) */
    delete: handleUnaryCall<BaseRequest, Empty>;
}
export interface CommentServiceClient extends Client {
    /** get comments using the filter */
    get(request: CommentRequest, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: CommentRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: CommentRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    /** count comments */
    count(request: BaseRequest, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    count(request: BaseRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    count(request: BaseRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    /** Upsert a comment */
    upsert(request: Comment, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    upsert(request: Comment, metadata: Metadata, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    upsert(request: Comment, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    /** Delete a comment: Only used to clean up incorrectly formatted comments (see consumer) */
    delete(request: BaseRequest, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    delete(request: BaseRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    delete(request: BaseRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
}
export declare const CommentServiceClient: {
    new (address: string, credentials: ChannelCredentials, options?: Partial<ClientOptions>): CommentServiceClient;
    service: typeof CommentServiceService;
    serviceName: string;
};
