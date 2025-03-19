/// <reference types="node" />
/// <reference types="node" />
import { type CallOptions, ChannelCredentials, Client, type ClientOptions, type ClientUnaryCall, type handleUnaryCall, Metadata, type ServiceError, type UntypedServiceImplementation } from "@grpc/grpc-js";
import { BaseRequest, Comment, CommentRequest, Comments, Counts } from "./comment";
import { Empty } from "./google/protobuf/Empty";
export declare const protobufPackage = "comment";
export type UserCommentServiceService = typeof UserCommentServiceService;
export declare const UserCommentServiceService: {
    readonly get: {
        readonly path: "/comment.UserCommentService/Get";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: CommentRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => CommentRequest;
        readonly responseSerialize: (value: Comments) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Comments;
    };
    readonly count: {
        readonly path: "/comment.UserCommentService/Count";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Counts) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Counts;
    };
    readonly upsert: {
        readonly path: "/comment.UserCommentService/Upsert";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: Comment) => Buffer;
        readonly requestDeserialize: (value: Buffer) => Comment;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
    readonly delete: {
        readonly path: "/comment.UserCommentService/Delete";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
};
export interface UserCommentServiceServer extends UntypedServiceImplementation {
    get: handleUnaryCall<CommentRequest, Comments>;
    count: handleUnaryCall<BaseRequest, Counts>;
    upsert: handleUnaryCall<Comment, Empty>;
    delete: handleUnaryCall<BaseRequest, Empty>;
}
export interface UserCommentServiceClient extends Client {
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
export declare const UserCommentServiceClient: {
    new (address: string, credentials: ChannelCredentials, options?: Partial<ClientOptions>): UserCommentServiceClient;
    service: typeof UserCommentServiceService;
    serviceName: string;
};
