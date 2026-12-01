// Laravel Pagination Json Response
//export type Pagination<T> = {
//    data: T[];
export type PaginationLaravelMeta = {
    current_page: number
    last_page: number
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    base_url: string;
};